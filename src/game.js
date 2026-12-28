export const N = 15;
export const key = (x, y) => x + "," + y;
export const coords = (i) => i.split(",").map(Number);
export const isInBounds = (p, limit = 0) => {
  if (!limit) return true;
  const [x, y] = typeof p === "string" ? coords(p) : p;
  return x >= 0 && x < limit && y >= 0 && y < limit;
};
export const axes = [
  [1, 0],
  [0, 1],
  [1, 1],
  [1, -1],
];
const offset = (x, y, dx, dy, n) => key(x + n * dx, y + n * dy);
function winning(board, last, blockTwoEnds = false) {
  if (!last) return;
  const [x, y] = coords(last),
    player = board.get(last),
    opp = player === 1 ? 2 : 1;
  for (const [dx, dy] of axes) {
    let neg = 0;
    while (board.get(offset(x, y, dx, dy, -(neg + 1))) === player) neg++;
    let pos = 0;
    while (board.get(offset(x, y, dx, dy, pos + 1)) === player) pos++;
    const len = neg + 1 + pos;
    if (len < 5) continue;
    if (blockTwoEnds && len === 5) {
      const before = board.get(offset(x, y, dx, dy, -(neg + 1)));
      const after = board.get(offset(x, y, dx, dy, pos + 1));
      if (before === opp && after === opp) continue;
    }
    const start = Math.max(-neg, Math.min(pos - 4, -2));
    const line = [];
    for (let k = start; k < start + 5; k++) line.push(offset(x, y, dx, dy, k));
    return line;
  }
}
export function analyze(moves, opts = {}) {
  const board = new Map();
  moves.forEach((p, k) => board.set(p, 1 + (k % 2)));
  const last = moves.at(-1),
    line = winning(board, last, !!opts.blockTwoEnds);
  const limit = opts.boardLimit || 0;
  const full = limit > 0 && moves.length >= limit * limit;
  return {
    board,
    last,
    line,
    turn: 1 + (moves.length % 2),
    result: line ? board.get(last) : full ? 3 : 0,
  };
}
// Accumulate each occupied five-cell window once, independent of the area between moves.
export function bot(moves, opts = {}) {
  const limit = opts.boardLimit || 0;
  const { board, result, last } = analyze(moves, opts);
  if (result) return null;
  if (!last) return key(7, 7);
  const [lx, ly] = coords(last);
  const scores = new Map(),
    seen = new Set();
  const attack = [0, 2, 20, 350, 1e7],
    defend = [0, 1, 18, 300, 1e5];
  for (const p of board.keys()) {
    const [x, y] = coords(p);
    for (const [dx, dy] of axes)
      for (let k = -4; k <= 0; k++) {
        const id = offset(x, y, dx, dy, k) + "/" + dx + "," + dy;
        if (seen.has(id)) continue;
        seen.add(id);
        let ours = 0,
          theirs = 0,
          blocked = false;
        const empty = [];
        for (let j = k; j < k + 5; j++) {
          const cx = x + j * dx,
            cy = y + j * dy;
          if (limit && (cx < 0 || cx >= limit || cy < 0 || cy >= limit)) {
            blocked = true;
            break;
          }
          const pos = key(cx, cy),
            owner = board.get(pos);
          if (owner === 1) theirs++;
          else if (owner === 2) ours++;
          else empty.push(pos);
        }
        if (blocked || (ours && theirs)) continue;
        for (const pos of empty) {
          const [cx, cy] = coords(pos);
          const bonus =
            0.04 / (1 + Math.abs(cx - lx) + Math.abs(cy - ly)) +
            0.05 / (1 + Math.abs(cx - 7) + Math.abs(cy - 7));
          scores.set(
            pos,
            (scores.get(pos) ?? bonus) + attack[ours] + defend[theirs],
          );
        }
      }
  }
  let best = -Infinity,
    choice;
  for (const [p, s] of scores)
    if (s > best) {
      choice = p;
      best = s;
    }
  if (!choice && limit) {
    for (let y = 0; y < limit; y++)
      for (let x = 0; x < limit; x++) {
        const p = key(x, y);
        if (!board.has(p)) return p;
      }
  }
  return choice;
}
