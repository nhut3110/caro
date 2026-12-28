import { analyze, axes, coords, key } from "./game.js";

export const LEVELS = [
  {
    id: "easy",
    name: "Dễ",
    desc: "Thư giãn · Phù hợp làm quen",
    tone: "green",
    badge: "🌱",
  },
  {
    id: "medium",
    name: "Trung bình",
    desc: "Cân sức · Biết chặn và tạo thế",
    tone: "blue",
    badge: "⚡",
  },
  {
    id: "hard",
    name: "Khó",
    desc: "Sắc bén · Đọc nước và chặn gọng kìm",
    tone: "orange",
    badge: "🔥",
  },
  {
    id: "extreme",
    name: "Cực khó",
    desc: "Cao thủ · Tính sâu nhiều nước & VCF",
    tone: "purple",
    badge: "👑",
  },
];

export const levelById = (id) =>
  LEVELS.find((l) => l.id === id) ?? LEVELS[1];

// ---------- Precomputed 9-cell Pattern Lookup Table (3^8 = 6,561 entries) ----------
// Categories for a 9-cell window where center (index 4) is occupied by current player:
const CAT_NONE = 0;
const CAT_CLOSED2 = 1;
const CAT_OPEN2 = 2;
const CAT_CLOSED3 = 3;
const CAT_OPEN3 = 4;
const CAT_CLOSED4 = 5;
const CAT_OPEN4 = 6;
const CAT_FIVE = 7;

const POW3 = [1, 3, 9, 27, 81, 243, 729, 2187];
const LINE_CAT = new Uint8Array(6561);
// When category is CAT_CLOSED4, stores the offset (-4..+4, shifted +4 -> 0..8) of the single winning cell
const LINE_WIN_POS = new Int8Array(6561).fill(-1);

function hasFiveInLine(arr) {
  let run = 0;
  for (let i = 0; i < 9; i++) {
    if (arr[i] === 1) {
      if (++run >= 5) return true;
    } else run = 0;
  }
  return false;
}

function countWinSpots(arr) {
  let count = 0,
    lastPos = -1;
  for (let i = 0; i < 9; i++) {
    if (arr[i] !== 0) continue;
    arr[i] = 1;
    if (hasFiveInLine(arr)) {
      count++;
      lastPos = i;
    }
    arr[i] = 0;
  }
  return [count, lastPos];
}

function hasOpenFourNext(arr) {
  for (let i = 0; i < 9; i++) {
    if (arr[i] !== 0) continue;
    arr[i] = 1;
    const [wins] = countWinSpots(arr);
    arr[i] = 0;
    if (wins >= 2) return true;
  }
  return false;
}

function hasClosedFourNext(arr) {
  for (let i = 0; i < 9; i++) {
    if (arr[i] !== 0) continue;
    arr[i] = 1;
    const [wins] = countWinSpots(arr);
    arr[i] = 0;
    if (wins >= 1) return true;
  }
  return false;
}

function hasOpenThreeNext(arr) {
  for (let i = 0; i < 9; i++) {
    if (arr[i] !== 0) continue;
    arr[i] = 1;
    const ok = hasOpenFourNext(arr);
    arr[i] = 0;
    if (ok) return true;
  }
  return false;
}

function hasClosedThreeNext(arr) {
  for (let i = 0; i < 9; i++) {
    if (arr[i] !== 0) continue;
    arr[i] = 1;
    const ok = hasClosedFourNext(arr);
    arr[i] = 0;
    if (ok) return true;
  }
  return false;
}

(function initLUT() {
  const arr = new Uint8Array(9);
  arr[4] = 1;
  for (let code = 0; code < 6561; code++) {
    let n = code;
    for (let k = 0; k < 8; k++) {
      const idx = k < 4 ? k : k + 1;
      arr[idx] = n % 3;
      n = Math.floor(n / 3);
    }
    if (hasFiveInLine(arr)) {
      LINE_CAT[code] = CAT_FIVE;
      continue;
    }
    const [wins, winPos] = countWinSpots(arr);
    if (wins >= 2) {
      LINE_CAT[code] = CAT_OPEN4;
      continue;
    }
    if (wins === 1) {
      LINE_CAT[code] = CAT_CLOSED4;
      LINE_WIN_POS[code] = winPos;
      continue;
    }
    if (hasOpenFourNext(arr)) {
      LINE_CAT[code] = CAT_OPEN3;
      continue;
    }
    if (hasClosedFourNext(arr)) {
      LINE_CAT[code] = CAT_CLOSED3;
      continue;
    }
    if (hasOpenThreeNext(arr)) {
      LINE_CAT[code] = CAT_OPEN2;
      continue;
    }
    if (hasClosedThreeNext(arr)) {
      LINE_CAT[code] = CAT_CLOSED2;
      continue;
    }
    LINE_CAT[code] = CAT_NONE;
  }
})();

// ---------- Zobrist Hashing for Transposition Table ----------
function makeRng(seed = 0x9e3779b9) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return (t ^ (t >>> 14)) >>> 0;
  };
}

const HASH_MAX = 64 * 64;
const ZOBRIST_HI = [new Uint32Array(HASH_MAX), new Uint32Array(HASH_MAX)];
const ZOBRIST_LO = [new Uint32Array(HASH_MAX), new Uint32Array(HASH_MAX)];
(function initZobrist() {
  const rng = makeRng(20261227);
  for (let p = 0; p < 2; p++) {
    for (let i = 0; i < HASH_MAX; i++) {
      ZOBRIST_HI[p][i] = rng();
      ZOBRIST_LO[p][i] = rng();
    }
  }
})();

// ---------- Fast Compact Flat Board for Search ----------
class FastBoard {
  constructor(moves, limit = 0) {
    const pts = moves.map((m) => coords(m));
    if (limit > 0) {
      // Exact bounded board (0..limit-1) surrounded by a 1-cell impassable wall ring (sentinel=3)
      this.ox = -1;
      this.oy = -1;
      this.w = limit + 2;
      this.h = limit + 2;
    } else {
      let minX = Infinity,
        maxX = -Infinity,
        minY = Infinity,
        maxY = -Infinity;
      for (const [x, y] of pts) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
      const pad = 6;
      this.ox = minX - pad;
      this.oy = minY - pad;
      this.w = maxX - minX + 1 + pad * 2;
      this.h = maxY - minY + 1 + pad * 2;
    }
    this.size = this.w * this.h;
    this.cells = new Uint8Array(this.size);
    this.near = new Uint8Array(this.size); // neighbor count within radius 2
    this.hashHi = 0;
    this.hashLo = 0;
    this.count = 0;
    this.lastIdx = -1;
    this.useHash = this.size <= HASH_MAX;

    if (limit > 0) {
      for (let x = 0; x < this.w; x++) {
        this.cells[x] = 3;
        this.cells[(this.h - 1) * this.w + x] = 3;
      }
      for (let y = 0; y < this.h; y++) {
        this.cells[y * this.w] = 3;
        this.cells[y * this.w + (this.w - 1)] = 3;
      }
    }

    for (let i = 0; i < pts.length; i++) {
      const [x, y] = pts[i];
      const lx = x - this.ox,
        ly = y - this.oy;
      if (lx < 0 || ly < 0 || lx >= this.w || ly >= this.h) continue;
      const idx = ly * this.w + lx;
      this.place(idx, 1 + (i % 2));
    }
  }

  toKey(idx) {
    const x = (idx % this.w) + this.ox;
    const y = Math.floor(idx / this.w) + this.oy;
    return key(x, y);
  }

  place(idx, player) {
    this.cells[idx] = player;
    this.count++;
    this.lastIdx = idx;
    if (this.useHash) {
      this.hashHi = (this.hashHi ^ ZOBRIST_HI[player - 1][idx]) >>> 0;
      this.hashLo = (this.hashLo ^ ZOBRIST_LO[player - 1][idx]) >>> 0;
    }
    const cx = idx % this.w,
      cy = Math.floor(idx / this.w);
    const y0 = Math.max(1, cy - 2),
      y1 = Math.min(this.h - 2, cy + 2);
    const x0 = Math.max(1, cx - 2),
      x1 = Math.min(this.w - 2, cx + 2);
    for (let y = y0; y <= y1; y++) {
      const row = y * this.w;
      for (let x = x0; x <= x1; x++) this.near[row + x]++;
    }
  }

  unplace(idx, player, prevLast) {
    this.cells[idx] = 0;
    this.count--;
    this.lastIdx = prevLast;
    if (this.useHash) {
      this.hashHi = (this.hashHi ^ ZOBRIST_HI[player - 1][idx]) >>> 0;
      this.hashLo = (this.hashLo ^ ZOBRIST_LO[player - 1][idx]) >>> 0;
    }
    const cx = idx % this.w,
      cy = Math.floor(idx / this.w);
    const y0 = Math.max(1, cy - 2),
      y1 = Math.min(this.h - 2, cy + 2);
    const x0 = Math.max(1, cx - 2),
      x1 = Math.min(this.w - 2, cx + 2);
    for (let y = y0; y <= y1; y++) {
      const row = y * this.w;
      for (let x = x0; x <= x1; x++) this.near[row + x]--;
    }
  }

  // Encode 8 neighbors along axis (dx, dy) around (cx, cy) for `player`
  axisCode(cx, cy, dx, dy, player) {
    const w = this.w,
      h = this.h,
      cells = this.cells;
    let code = 0;
    for (let k = 0; k < 8; k++) {
      const step = k < 4 ? k - 4 : k - 3;
      const nx = cx + step * dx,
        ny = cy + step * dy;
      let v;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) v = 2;
      else {
        const c = cells[ny * w + nx];
        v = c === 0 ? 0 : c === player ? 1 : 2;
      }
      code += v * POW3[k];
    }
    return code;
  }

  // Analyze placing `player` at `idx` across all 4 axes
  inspect(idx, player) {
    const cx = idx % this.w,
      cy = Math.floor(idx / this.w);
    let five = 0,
      open4 = 0,
      closed4 = 0,
      open3 = 0,
      closed3 = 0,
      open2 = 0,
      closed2 = 0,
      blockIdx = -1;

    for (let a = 0; a < 4; a++) {
      const dx = axes[a][0],
        dy = axes[a][1];
      const code = this.axisCode(cx, cy, dx, dy, player);
      const cat = LINE_CAT[code];
      if (cat === CAT_FIVE) five++;
      else if (cat === CAT_OPEN4) open4++;
      else if (cat === CAT_CLOSED4) {
        closed4++;
        const pos = LINE_WIN_POS[code];
        if (pos >= 0) {
          const step = pos - 4;
          blockIdx = (cy + step * dy) * this.w + (cx + step * dx);
        }
      } else if (cat === CAT_OPEN3) open3++;
      else if (cat === CAT_CLOSED3) closed3++;
      else if (cat === CAT_OPEN2) open2++;
      else if (cat === CAT_CLOSED2) closed2++;
    }

    let score = 0;
    if (five) score = 10_000_000;
    else if (open4 || closed4 >= 2) score = 600_000;
    else if (closed4 && open3) score = 320_000;
    else if (open3 >= 2) score = 110_000;
    else {
      score =
        closed4 * 12_000 +
        open3 * 9_500 +
        closed3 * 1_100 +
        open2 * 480 +
        closed2 * 85;
      if (open2 >= 2) score += 1_400;
      if (open2 && closed3) score += 900;
    }

    return {
      score,
      five,
      open4,
      closed4,
      open3,
      closed3,
      open2,
      closed2,
      blockIdx,
    };
  }
}

// ---------- Fallback Sparse Evaluator for Wildly Scattered Coordinates ----------
function sparseBestMove(moves, aiSide) {
  const { board, last } = analyze(moves);
  const opp = 3 - aiSide;
  const candidates = new Set();
  for (const p of board.keys()) {
    const [x, y] = coords(p);
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        const k = key(x + dx, y + dy);
        if (!board.has(k)) candidates.add(k);
      }
    }
  }
  const inspectSparse = (p, player) => {
    const [cx, cy] = coords(p);
    let five = 0,
      open4 = 0,
      closed4 = 0,
      open3 = 0,
      closed3 = 0,
      open2 = 0;
    for (const [dx, dy] of axes) {
      let code = 0;
      for (let k = 0; k < 8; k++) {
        const step = k < 4 ? k - 4 : k - 3;
        const c = board.get(key(cx + step * dx, cy + step * dy)) || 0;
        const v = c === 0 ? 0 : c === player ? 1 : 2;
        code += v * POW3[k];
      }
      const cat = LINE_CAT[code];
      if (cat === CAT_FIVE) five++;
      else if (cat === CAT_OPEN4) open4++;
      else if (cat === CAT_CLOSED4) closed4++;
      else if (cat === CAT_OPEN3) open3++;
      else if (cat === CAT_CLOSED3) closed3++;
      else if (cat === CAT_OPEN2) open2++;
    }
    if (five) return 10_000_000;
    if (open4 || closed4 >= 2) return 600_000;
    if (closed4 && open3) return 320_000;
    if (open3 >= 2) return 110_000;
    return closed4 * 12_000 + open3 * 9_500 + closed3 * 1_100 + open2 * 480;
  };
  const [lx, ly] = coords(last ?? "7,7");
  let bestP = null,
    bestScore = -Infinity;
  for (const p of candidates) {
    const att = inspectSparse(p, aiSide);
    if (att >= 10_000_000) return p;
    const def = inspectSparse(p, opp);
    const [x, y] = coords(p);
    const prox = 10 / (1 + Math.abs(x - lx) + Math.abs(y - ly));
    const total = att * 1.15 + def + prox;
    if (total > bestScore) {
      bestScore = total;
      bestP = p;
    }
  }
  return bestP ?? key(7, 7);
}

// ---------- Threat & Candidate Analysis ----------
function collectCandidates(fb, side, limit = 20) {
  const opp = 3 - side;
  const cells = fb.cells,
    near = fb.near,
    w = fb.w,
    h = fb.h;
  const lastX = fb.lastIdx >= 0 ? fb.lastIdx % w : Math.floor(w / 2);
  const lastY = fb.lastIdx >= 0 ? Math.floor(fb.lastIdx / w) : Math.floor(h / 2);

  const myWins = [],
    oppWins = [],
    myForcing = [],
    oppUrgent = [],
    others = [];

  for (let y = 1; y < h - 1; y++) {
    const row = y * w;
    for (let x = 1; x < w - 1; x++) {
      const idx = row + x;
      if (cells[idx] !== 0 || near[idx] === 0) continue;
      const a = fb.inspect(idx, side);
      if (a.five) {
        myWins.push({ idx, prio: 20_000_000, a, d: null });
        continue;
      }
      const d = fb.inspect(idx, opp);
      if (d.five) {
        oppWins.push({ idx, prio: 15_000_000 + a.score, a, d });
        continue;
      }
      const prox = 25 / (1 + Math.abs(x - lastX) + Math.abs(y - lastY));
      const prio = a.score * 1.12 + d.score * 1.02 + prox;
      const entry = { idx, prio, a, d };
      if (a.open4 || a.closed4 >= 2) {
        myForcing.push(entry);
      } else if (d.open4 || d.closed4 >= 2 || (d.closed4 && d.open3)) {
        oppUrgent.push(entry);
      } else {
        others.push(entry);
      }
    }
  }

  if (myWins.length) return myWins;
  if (oppWins.length) {
    oppWins.sort((u, v) => v.prio - u.prio);
    return oppWins;
  }
  if (myForcing.length) {
    myForcing.sort((u, v) => v.prio - u.prio);
    return myForcing.slice(0, Math.min(limit, 8));
  }

  // If opponent threatens an unstoppable Open-4 / 4-3 next turn, prioritize blocking OR counter-4s!
  if (oppUrgent.length) {
    const counter4 = others.filter((e) => e.a.closed4 > 0);
    const merged = [...oppUrgent, ...counter4];
    // Also keep top blocking squares around opponent's 3s/4s
    others.sort((u, v) => v.prio - u.prio);
    for (const e of others) {
      if (merged.length >= Math.min(limit, 14)) break;
      if (e.d.open3 || e.d.closed4 || e.a.open3) merged.push(e);
    }
    merged.sort((u, v) => v.prio - u.prio);
    return merged.slice(0, limit);
  }

  others.sort((u, v) => v.prio - u.prio);
  return others.slice(0, limit);
}

// ---------- Static Position Evaluator (Tempo-Aware + Forced-Block Quiescence) ----------
function evaluate(fb, sideToMove, qDepth = 0) {
  const opp = 3 - sideToMove;
  const cells = fb.cells,
    near = fb.near,
    w = fb.w,
    h = fb.h;

  let myWinCount = 0,
    oppWinCount = 0,
    oppWinIdx = -1;
  let myUnstoppable = 0,
    oppUnstoppable = 0;
  let myDouble3 = 0,
    oppDouble3 = 0;
  let mySum = 0,
    oppSum = 0;
  let myMax = 0,
    oppMax = 0;

  for (let y = 1; y < h - 1; y++) {
    const row = y * w;
    for (let x = 1; x < w - 1; x++) {
      const idx = row + x;
      if (cells[idx] !== 0 || near[idx] === 0) continue;
      const a = fb.inspect(idx, sideToMove);
      if (a.five) {
        myWinCount++;
        continue;
      }
      const d = fb.inspect(idx, opp);
      if (d.five) {
        oppWinCount++;
        oppWinIdx = idx;
      }
      if (a.open4 || a.closed4 >= 2 || (a.closed4 && a.open3)) myUnstoppable++;
      else if (a.open3 >= 2) myDouble3++;
      if (d.open4 || d.closed4 >= 2 || (d.closed4 && d.open3)) oppUnstoppable++;
      else if (d.open3 >= 2) oppDouble3++;

      const as = Math.min(a.score, 60_000);
      const ds = Math.min(d.score, 60_000);
      mySum += as;
      oppSum += ds;
      if (as > myMax) myMax = as;
      if (ds > oppMax) oppMax = ds;
    }
  }

  if (myWinCount > 0) return 9_000_000;
  if (oppWinCount >= 2) return -8_500_000;
  if (oppWinCount === 1) {
    // Quiescence-resolve a forced single block so spite closed-4s never fool the horizon!
    if (qDepth < 6 && oppWinIdx >= 0) {
      const prev = fb.lastIdx;
      fb.place(oppWinIdx, sideToMove);
      const score = -evaluate(fb, opp, qDepth + 1);
      fb.unplace(oppWinIdx, sideToMove, prev);
      return score;
    }
    return (mySum - oppSum) * 0.4 - 4_000;
  }
  if (myUnstoppable > 0) return 2_400_000 + myUnstoppable * 20_000;
  if (oppUnstoppable >= 2) return -1_800_000;
  if (oppUnstoppable === 1) return -650_000 + myDouble3 * 40_000 + myMax * 0.4;
  if (myDouble3 > 0) return 520_000 + myDouble3 * 30_000 - oppDouble3 * 60_000;
  if (oppDouble3 > 0) return -320_000 + myMax * 0.6;

  // Balanced tempo-aware score that respects opponent's developing cluster
  return mySum * 1.1 - oppSum * 1.06 + myMax * 0.52 - oppMax * 0.48;
}

// ---------- VCF (Victory by Continuous Fours) Solver ----------
function findVCF(fb, attacker, maxDepth, state) {
  if (maxDepth <= 0 || performance.now() > state.deadline) return -1;
  state.nodes++;

  const defender = 3 - attacker;
  const cells = fb.cells,
    near = fb.near,
    w = fb.w,
    h = fb.h;

  let defWinIdx = -1,
    defWinCount = 0;
  const fours = [];

  for (let y = 1; y < h - 1; y++) {
    const row = y * w;
    for (let x = 1; x < w - 1; x++) {
      const idx = row + x;
      if (cells[idx] !== 0 || near[idx] === 0) continue;
      const a = fb.inspect(idx, attacker);
      if (a.five) return idx; // immediate 5!
      const d = fb.inspect(idx, defender);
      if (d.five) {
        defWinCount++;
        defWinIdx = idx;
      }
      if (a.open4 || a.closed4 >= 2) {
        fours.push({ idx, instant: true, blockIdx: -1, prio: 1_000_000 + a.score });
      } else if (a.closed4 === 1 && a.blockIdx >= 0) {
        fours.push({
          idx,
          instant: false,
          blockIdx: a.blockIdx,
          prio: (a.open3 ? 200_000 : 10_000) + a.score,
        });
      }
    }
  }

  // If defender already has >= 2 winning threats, attacker cannot force a VCF
  if (defWinCount >= 2) return -1;

  // If defender has 1 winning threat, attacker MUST block it AND make a four simultaneously
  if (defWinCount === 1) {
    const forced = fours.find((f) => f.idx === defWinIdx);
    if (!forced) return -1;
    if (forced.instant) return forced.idx;
    if (maxDepth < 2 || forced.blockIdx < 0) return -1;
    const prev = fb.lastIdx;
    fb.place(forced.idx, attacker);
    if (fb.cells[forced.blockIdx] === 0) {
      // Check if defender's forced block actually wins for defender!
      if (fb.inspect(forced.blockIdx, defender).five) {
        fb.unplace(forced.idx, attacker, prev);
        return -1;
      }
      const prev2 = fb.lastIdx;
      fb.place(forced.blockIdx, defender);
      const res = findVCF(fb, attacker, maxDepth - 2, state);
      fb.unplace(forced.blockIdx, defender, prev2);
      fb.unplace(forced.idx, attacker, prev);
      return res >= 0 ? forced.idx : -1;
    }
    fb.unplace(forced.idx, attacker, prev);
    return -1;
  }

  // Check instant winning four (Open-4 or Double-4)
  for (const f of fours) {
    if (f.instant) return f.idx;
  }
  if (maxDepth < 2 || !fours.length) return -1;

  fours.sort((u, v) => v.prio - u.prio);
  const branchCap = Math.min(fours.length, 10);

  for (let i = 0; i < branchCap; i++) {
    if (performance.now() > state.deadline) return -1;
    const f = fours[i];
    const reply = f.blockIdx;
    if (reply < 0 || fb.cells[reply] !== 0) continue;

    const prev = fb.lastIdx;
    fb.place(f.idx, attacker);

    // If defender's forced block wins for defender, this four fails
    if (fb.inspect(reply, defender).five) {
      fb.unplace(f.idx, attacker, prev);
      continue;
    }

    const prev2 = fb.lastIdx;
    fb.place(reply, defender);
    const res = findVCF(fb, attacker, maxDepth - 2, state);
    fb.unplace(reply, defender, prev2);
    fb.unplace(f.idx, attacker, prev);

    if (res >= 0) return f.idx;
  }
  return -1;
}

// ---------- Iterative Deepening Alpha-Beta with Zobrist TT ----------
const TT_EXACT = 0,
  TT_LOWER = 1,
  TT_UPPER = 2;

function searchBest(fb, side, cfg) {
  const opp = 3 - side;
  const start = performance.now();
  const deadline = start + cfg.timeMs;

  // 1. Instant tactical / VCF check
  if (cfg.vcfDepth > 0) {
    const vcfState = { nodes: 0, deadline: start + Math.min(90, cfg.timeMs * 0.25) };
    const winMove = findVCF(fb, side, cfg.vcfDepth, vcfState);
    if (winMove >= 0) return winMove;
  }

  let rootCands = collectCandidates(fb, side, cfg.rootWidth);
  if (!rootCands.length) return Math.floor(fb.size / 2);
  if (rootCands.length === 1) return rootCands[0].idx;

  // 2. Defensive VCF check (on hard / extreme): if opponent has a forced VCF win,
  // prioritize moves that actually refute opponent's VCF!
  if (cfg.defendVcfDepth > 0 && !rootCands[0].a?.five) {
    const oppVcfState = {
      nodes: 0,
      deadline: start + Math.min(70, cfg.timeMs * 0.18),
    };
    const oppThreat = findVCF(fb, opp, cfg.defendVcfDepth, oppVcfState);
    if (oppThreat >= 0) {
      const refutations = [];
      const testDeadline = start + Math.min(180, cfg.timeMs * 0.42);
      for (const c of rootCands) {
        if (performance.now() > testDeadline) break;
        const prev = fb.lastIdx;
        fb.place(c.idx, side);
        const stillWins = findVCF(fb, opp, cfg.defendVcfDepth - 2, {
          nodes: 0,
          deadline: Math.min(testDeadline, performance.now() + 28),
        });
        fb.unplace(c.idx, side, prev);
        if (stillWins < 0) refutations.push(c);
      }
      if (refutations.length === 1) return refutations[0].idx;
      if (refutations.length > 1) rootCands = refutations;
    }
  }

  const tt = new Map();
  let aborted = false;

  // Exact 52-bit integer TT key (26-bit hi + 25-bit lo + 1-bit turn, zero float rounding!)
  const ttKey = (turn) =>
    fb.useHash
      ? (fb.hashHi & 0x3ffffff) * 67108864 +
        ((fb.hashLo & 0x1ffffff) * 2) +
        (turn - 1)
      : null;

  function negamax(depth, alpha, beta, turn, ply) {
    if (performance.now() > deadline) {
      aborted = true;
      return 0;
    }

    const tk = ttKey(turn);
    let ttBest = -1;
    if (tk !== null) {
      const entry = tt.get(tk);
      if (entry) {
        ttBest = entry.move;
        if (entry.depth >= depth) {
          if (entry.flag === TT_EXACT) return entry.score;
          if (entry.flag === TT_LOWER && entry.score > alpha) alpha = entry.score;
          else if (entry.flag === TT_UPPER && entry.score < beta) beta = entry.score;
          if (alpha >= beta) return entry.score;
        }
      }
    }

    if (depth <= 0) {
      // Optional shallow VCF probe at leaf for extreme level
      if (cfg.leafVcf && ply <= 6) {
        const quick = findVCF(fb, turn, 4, {
          nodes: 0,
          deadline: Math.min(deadline, performance.now() + 5),
        });
        if (quick >= 0) return 8_500_000 - ply * 1000;
      }
      return evaluate(fb, turn);
    }

    const width =
      depth >= 4 ? cfg.innerWidth : Math.max(6, cfg.innerWidth - 3);
    const cands = collectCandidates(fb, turn, width);
    if (!cands.length) return 0;

    if (cands[0].a?.five) return 10_000_000 - ply * 1000;

    // Move TT best move to the very front for maximum alpha-beta cutoffs
    if (ttBest >= 0) {
      const idx = cands.findIndex((c) => c.idx === ttBest);
      if (idx > 0) {
        const [hit] = cands.splice(idx, 1);
        cands.unshift(hit);
      }
    }

    // Single forced block doesn't consume a full ply (extension!)
    const ext = cands.length === 1 && ply < cfg.maxDepth + 4 ? 1 : 0;

    const origAlpha = alpha;
    let bestScore = -Infinity,
      bestIdx = cands[0].idx;

    for (let i = 0; i < cands.length; i++) {
      const mv = cands[i].idx;
      const prev = fb.lastIdx;
      fb.place(mv, turn);
      const score = -negamax(depth - 1 + ext, -beta, -alpha, 3 - turn, ply + 1);
      fb.unplace(mv, turn, prev);

      if (aborted) return 0;
      if (score > bestScore) {
        bestScore = score;
        bestIdx = mv;
      }
      if (score > alpha) alpha = score;
      if (alpha >= beta) break;
    }

    if (tk !== null && tt.size < 80_000) {
      const flag =
        bestScore <= origAlpha
          ? TT_UPPER
          : bestScore >= beta
            ? TT_LOWER
            : TT_EXACT;
      tt.set(tk, { depth, score: bestScore, flag, move: bestIdx });
    }
    return bestScore;
  }

  let bestMove = rootCands[0].idx;
  let bestRootScore = -Infinity;
  let lastScored = [];

  // Iterative deepening (2 -> 3 -> 4 -> ... up to maxDepth within time budget)
  const startDepth = Math.min(2, cfg.maxDepth);
  for (let depth = startDepth; depth <= cfg.maxDepth; depth++) {
    aborted = false;
    let iterBest = rootCands[0].idx;
    let iterScore = -Infinity;
    let alpha = -Infinity;
    const beta = Infinity;
    const scored = [];

    for (let i = 0; i < rootCands.length; i++) {
      const c = rootCands[i];
      const prev = fb.lastIdx;
      fb.place(c.idx, side);
      const s = -negamax(depth - 1, -beta, -alpha, opp, 1);
      fb.unplace(c.idx, side, prev);
      if (aborted) break;
      scored.push({ c, s });
      if (s > iterScore) {
        iterScore = s;
        iterBest = c.idx;
      }
      if (s > alpha) alpha = s;
      if (iterScore >= 9_000_000) break; // Found forced win!
    }

    if (!aborted) {
      bestMove = iterBest;
      bestRootScore = iterScore;
      scored.sort((u, v) => v.s - u.s);
      lastScored = scored;
      rootCands = scored.map((e) => e.c);
      if (bestRootScore >= 9_000_000 || bestRootScore <= -9_000_000) break;
    }
    if (performance.now() > deadline - 15) break;
  }

  // Optional mild variety for medium level ONLY among nearly equal moves
  if (cfg.variety && Math.abs(bestRootScore) < 50_000 && lastScored.length > 1) {
    const close = lastScored.filter((e) => e.s >= bestRootScore - 600);
    if (close.length > 1) {
      return close[Math.floor(Math.random() * Math.min(3, close.length))].c.idx;
    }
  }

  return bestMove;
}

// ---------- Easy Level (Natural, Friendly, Beatable) ----------
function easyMove(fb, side) {
  const opp = 3 - side;
  const cells = fb.cells,
    near = fb.near,
    w = fb.w,
    h = fb.h;
  const lastX = fb.lastIdx >= 0 ? fb.lastIdx % w : Math.floor(w / 2);
  const lastY = fb.lastIdx >= 0 ? Math.floor(fb.lastIdx / w) : Math.floor(h / 2);

  let blockIdx = -1;
  const list = [];
  for (let y = 1; y < h - 1; y++) {
    const row = y * w;
    for (let x = 1; x < w - 1; x++) {
      const idx = row + x;
      if (cells[idx] !== 0 || near[idx] === 0) continue;
      const a = fb.inspect(idx, side);
      if (a.five) return idx; // always take immediate win before blocking
      const d = fb.inspect(idx, opp);
      if (d.five && blockIdx < 0) blockIdx = idx;
      // Intentionally simple evaluation: doesn't strongly spot open-3s or forks
      const simpleAtt = a.open4 * 500 + a.closed4 * 350 + a.open3 * 180 + a.open2 * 90 + a.closed2 * 30;
      const simpleDef = d.open4 * 450 + d.closed4 * 260 + d.open3 * 130 + d.open2 * 60;
      const dist = Math.abs(x - lastX) + Math.abs(y - lastY);
      const prox = dist <= 2 ? 120 - dist * 25 : 20 / dist;
      const noise = Math.random() * 140;
      list.push({ idx, score: simpleAtt + simpleDef + prox + noise });
    }
  }
  if (blockIdx >= 0) return blockIdx;
  list.sort((u, v) => v.score - u.score);
  const pool = list.slice(0, Math.min(5, list.length));
  return pool[Math.floor(Math.random() * pool.length)].idx;
}

// ---------- Opening Book (Moves 1–3 for Strong Levels) ----------
function openingMove(moves, level) {
  if (moves.length === 0) return key(7, 7);
  if (moves.length === 1) {
    const [x, y] = coords(moves[0]);
    // Diagonally adjacent is the strongest pro response in Freestyle Gomoku!
    const diags = [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ];
    const orths = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];
    const pool = level === "easy" ? [...diags, ...orths] : diags;
    const [dx, dy] = pool[Math.floor(Math.random() * pool.length)];
    return key(x + dx, y + dy);
  }
  return null;
}

// ---------- Public Entry Point ----------
const CONFIGS = {
  medium: {
    maxDepth: 1,
    rootWidth: 12,
    innerWidth: 8,
    vcfDepth: 2,
    defendVcfDepth: 0,
    leafVcf: false,
    timeMs: 60,
    variety: true,
  },
  hard: {
    maxDepth: 4,
    rootWidth: 16,
    innerWidth: 12,
    vcfDepth: 8,
    defendVcfDepth: 6,
    leafVcf: false,
    timeMs: 280,
    variety: false,
  },
  extreme: {
    maxDepth: 6,
    rootWidth: 22,
    innerWidth: 15,
    vcfDepth: 16,
    defendVcfDepth: 12,
    leafVcf: true,
    timeMs: 900,
    variety: false,
  },
};

export function bestMove(moves, level = "medium", opts = {}) {
  const limit = opts?.boardLimit || 0;
  const { result, turn } = analyze(moves, opts);
  if (result) return null;

  const open = openingMove(moves, level);
  if (open) {
    if (!limit) return open;
    const [ox, oy] = coords(open);
    if (ox >= 0 && ox < limit && oy >= 0 && oy < limit) return open;
  }

  // Check bounding box span; use sparse solver if stones are wildly far apart
  if (!limit) {
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;
    for (const m of moves) {
      const [x, y] = coords(m);
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    if (maxX - minX > 50 || maxY - minY > 50) {
      return sparseBestMove(moves, turn);
    }
  }

  const fb = new FastBoard(moves, limit);
  if (level === "easy") {
    const idx = easyMove(fb, turn);
    return idx >= 0 ? fb.toKey(idx) : null;
  }
  const cfg = CONFIGS[level] ?? CONFIGS.medium;
  const idx = searchBest(fb, turn, cfg);
  return idx >= 0 ? fb.toKey(idx) : null;
}
