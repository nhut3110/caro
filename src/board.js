import { N, coords, key } from "./game.js";
import { markHTML } from "./cosmetics.js";
import {
  burstAtWorld,
  celebrateLineWorld,
  clearBoardFX,
  setBoardProjector,
  setDragging,
} from "./fx.js";

const ZOOM_STEPS = [28, 34, 40, 48, 56];
const DEFAULT_ZOOM = 2; // ~40px cells on mobile
const PAD = 1; // 1 extra overscan cell on each edge for gapless fractional panning
const REBASE_LIMIT = 2000;
const MIN_COORD = -999999999;
const MAX_COORD = 999999999;

const board = document.getElementById("board");
const locate = document.getElementById("locate");
const grid = document.createElement("div");
grid.id = "grid";
board.replaceChildren(grid);

const compactQuery = matchMedia("(max-width: 740px), (max-height: 540px)");
const reducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;
const mod = (n, m) => ((n % m) + m) % m;

let cols = N,
  rows = N,
  totalCols = N + PAD * 2,
  totalRows = N + PAD * 2,
  stepX = 40,
  stepY = 40,
  cells = [],
  camX = 0,
  camY = 0,
  baseX = 0,
  baseY = 0,
  originX = 0,
  originY = 0,
  zoomIndex = DEFAULT_ZOOM,
  defaultZoomIndex = DEFAULT_ZOOM,
  autoFollow = true,
  drag = null,
  pinch = null,
  pointers = new Map(),
  state = null,
  playable = false,
  pending = null,
  freshCell = null,
  hintCell = null,
  boardLimit = 0,
  moveOrder = null,
  skip = false,
  anim = null,
  dragRaf = 0,
  pendingCam = null,
  skins = { 1: "basic", 2: "basic" },
  moveFn = () => {},
  hooks = {
    shouldConfirm: () => false,
    onPendingChange: () => {},
    onZoomChange: () => {},
  };

const clampCam = (x, y) => [
  Math.max(MIN_COORD, Math.min(MAX_COORD - cols + 1, x)),
  Math.max(MIN_COORD, Math.min(MAX_COORD - rows + 1, y)),
];

function stopAnim() {
  if (anim?.raf) cancelAnimationFrame(anim.raf);
  anim = null;
}

function setPending(p) {
  if (pending === p) return;
  pending = p;
  hooks.onPendingChange(pending);
}

function notifyZoom() {
  hooks.onZoomChange({
    canOut: zoomIndex > 0,
    canIn: zoomIndex < ZOOM_STEPS.length - 1,
    index: zoomIndex,
  });
}

function updateTransform() {
  const tx = -(camX - originX) * stepX,
    ty = -(camY - originY) * stepY;
  grid.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
}

function updateLocateState() {
  if (!state) return;
  const [lx, ly] = coords(state.last ?? "7,7");
  const inView =
    lx >= camX - 0.15 &&
    ly >= camY - 0.15 &&
    lx <= camX + cols - 0.85 &&
    ly <= camY + rows - 0.85;
  locate.classList.toggle("away", !inView);
}

function setCamera(x, y, forceAll = false) {
  [camX, camY] = clampCam(x, y);
  const nextBaseX = Math.floor(camX),
    nextBaseY = Math.floor(camY);
  const shifted = nextBaseX !== baseX || nextBaseY !== baseY;
  let rebased = false;
  if (shifted) {
    baseX = nextBaseX;
    baseY = nextBaseY;
    if (
      Math.abs(baseX - originX) > REBASE_LIMIT ||
      Math.abs(baseY - originY) > REBASE_LIMIT
    ) {
      originX = baseX;
      originY = baseY;
      rebased = true;
    }
  }
  updateTransform();
  if (forceAll || rebased) renderCells(true, rebased);
  else if (shifted) renderCells(false, false);
  else updateLocateState();
}

function animateTo(targetX, targetY, duration) {
  stopAnim();
  const [tx, ty] = clampCam(targetX, targetY);
  const dist = Math.hypot(tx - camX, ty - camY);
  if (dist < 0.01 || reducedMotion()) {
    setCamera(tx, ty);
    return;
  }
  let startX = camX,
    startY = camY;
  if (dist > 12) {
    const ratio = 12 / dist;
    startX = tx - (tx - camX) * ratio;
    startY = ty - (ty - camY) * ratio;
    setCamera(startX, startY);
  }
  const glideDist = Math.min(dist, 12),
    dur =
      duration ?? Math.round(Math.min(420, Math.max(250, 210 + glideDist * 18))),
    startT = performance.now() - 8;
  const easeOutQuart = (t) => 1 - (1 - t) ** 4;
  const current = { kind: "glide", raf: 0 };
  anim = current;
  const tick = (now) => {
    if (anim !== current) return;
    const t = Math.min(1, (now - startT) / dur);
    const k = easeOutQuart(t);
    setCamera(startX + (tx - startX) * k, startY + (ty - startY) * k);
    if (t < 1) {
      current.raf = requestAnimationFrame(tick);
    } else {
      anim = null;
      setCamera(tx, ty);
    }
  };
  tick(performance.now());
}

function startInertia(vx, vy) {
  stopAnim();
  if (reducedMotion()) return;
  const speed = Math.hypot(vx, vy);
  if (speed < 0.002) return;
  const maxSpeed = 0.045;
  if (speed > maxSpeed) {
    const scale = maxSpeed / speed;
    vx *= scale;
    vy *= scale;
  }
  const current = { kind: "inertia", vx, vy, lastT: performance.now(), raf: 0 };
  anim = current;
  const tick = (now) => {
    if (anim !== current) return;
    const dt = Math.min(48, Math.max(1, now - current.lastT));
    current.lastT = now;
    const prevX = camX,
      prevY = camY;
    setCamera(camX + current.vx * dt, camY + current.vy * dt);
    if (camX === prevX) current.vx = 0;
    if (camY === prevY) current.vy = 0;
    const decay = Math.pow(0.89, dt / 16.667);
    current.vx *= decay;
    current.vy *= decay;
    if (Math.hypot(current.vx, current.vy) > 0.0004) {
      current.raf = requestAnimationFrame(tick);
    } else {
      anim = null;
    }
  };
  current.raf = requestAnimationFrame(tick);
}

function focusOn(p, smooth = false) {
  const [x, y] = coords(p ?? "7,7");
  const tx = x - Math.floor(cols / 2),
    ty = y - Math.floor(rows / 2);
  if (smooth) animateTo(tx, ty);
  else {
    stopAnim();
    setCamera(tx, ty, true);
  }
}

function buildCells() {
  totalCols = cols + PAD * 2;
  totalRows = rows + PAD * 2;
  grid.style.setProperty("--cw", `${stepX}px`);
  grid.style.setProperty("--ch", `${stepY}px`);
  const total = totalCols * totalRows;
  if (cells.length === total) {
    // Reposition existing cells if cell dimensions changed
    for (const el of cells) {
      if (el._x !== null) {
        el.style.transform = `translate3d(${(el._x - originX) * stepX}px, ${(el._y - originY) * stepY}px, 0)`;
      }
    }
    return;
  }
  const frag = document.createDocumentFragment();
  cells = [];
  for (let i = 0; i < total; i++) {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "cell";
    el.tabIndex = -1;
    el._x = null;
    el._y = null;
    el._cell = "";
    el._state = "";
    el._cls = "cell";
    el._dis = "";
    el._tab = -1;
    el.onclick = (e) => {
      if (e.detail && skip) return;
      const p = el.dataset.cell;
      const oob =
        boardLimit > 0 &&
        (el._x < 0 || el._x >= boardLimit || el._y < 0 || el._y >= boardLimit);
      if (!playable || oob || state?.board.has(p)) {
        if (pending) {
          setPending(null);
          renderCells(true);
        }
        return;
      }
      if (hooks.shouldConfirm()) {
        if (pending === p) {
          setPending(null);
          navigator.vibrate?.(12);
          moveFn(p);
        } else {
          setPending(p);
          navigator.vibrate?.(6);
          renderCells(true);
        }
      } else {
        setPending(null);
        moveFn(p);
      }
    };
    el.onkeydown = (e) => {
      const delta = {
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
      }[e.key];
      if (!delta) return;
      e.preventDefault();
      const [cx, cy] = coords(el.dataset.cell);
      const nx = cx + delta[0],
        ny = cy + delta[1];
      let nextCamX = camX,
        nextCamY = camY;
      if (nx < camX) nextCamX = nx;
      else if (nx > camX + cols - 1) nextCamX = nx - cols + 1;
      if (ny < camY) nextCamY = ny;
      else if (ny > camY + rows - 1) nextCamY = ny - rows + 1;
      if (nextCamX !== camX || nextCamY !== camY) {
        stopAnim();
        setCamera(nextCamX, nextCamY);
      }
      const target = cells[mod(ny, totalRows) * totalCols + mod(nx, totalCols)];
      if (!target) return;
      for (const b of cells) {
        const nextTab = b === target ? 0 : -1;
        if (b._tab !== nextTab) {
          b._tab = nextTab;
          b.tabIndex = nextTab;
        }
      }
      target.focus({ preventScroll: true });
    };
    frag.append(el);
    cells.push(el);
  }
  grid.replaceChildren(frag);
}

function measure(preserveCenter = true) {
  const w = board.clientWidth,
    h = board.clientHeight;
  if (w < 60 || h < 60) return;
  let nextCols = N,
    nextRows = N;
  if (compactQuery.matches) {
    const target = ZOOM_STEPS[zoomIndex];
    nextCols = Math.max(6, Math.min(20, Math.round(w / target)));
    nextRows = Math.max(6, Math.min(24, Math.round(h / target)));
  }
  const nextStepX = (w + 1) / nextCols,
    nextStepY = (h + 1) / nextRows;
  const gridChanged =
    nextCols !== cols ||
    nextRows !== rows ||
    cells.length !== (nextCols + PAD * 2) * (nextRows + PAD * 2);
  const stepChanged =
    Math.abs(nextStepX - stepX) > 0.01 || Math.abs(nextStepY - stepY) > 0.01;
  if (!gridChanged && !stepChanged) return;

  const centerWorldX = camX + cols / 2,
    centerWorldY = camY + rows / 2;
  cols = nextCols;
  rows = nextRows;
  stepX = nextStepX;
  stepY = nextStepY;
  buildCells();
  if (preserveCenter) {
    const nextX = gridChanged ? Math.round(centerWorldX - cols / 2) : camX;
    const nextY = gridChanged ? Math.round(centerWorldY - rows / 2) : camY;
    setCamera(nextX, nextY, true);
  } else {
    updateTransform();
    renderCells(true, true);
  }
}

function renderCells(full = true, repositionAll = false) {
  if (!state) return;
  const { board: stones, last, line, turn } = state;
  if (pending && (!playable || stones.has(pending))) setPending(null);
  const [lx, ly] = coords(last ?? "7,7");
  const inView =
    lx >= camX - 0.15 &&
    ly >= camY - 0.15 &&
    lx <= camX + cols - 0.85 &&
    ly <= camY + rows - 0.85;
  locate.classList.toggle("away", !inView);

  const [px, py] = pending ? coords(pending) : [null, null];
  const midX = baseX + Math.floor(cols / 2),
    midY = baseY + Math.floor(rows / 2);

  for (let r = 0; r < totalRows; r++) {
    const y = baseY - PAD + r;
    const rowOff = mod(y, totalRows) * totalCols;
    for (let c = 0; c < totalCols; c++) {
      const x = baseX - PAD + c;
      const el = cells[rowOff + mod(x, totalCols)];
      const moved = el._x !== x || el._y !== y;
      // Fast path during panning: skip cells that didn't wrap from an edge!
      if (!full && !moved) continue;

      if (moved || repositionAll) {
        el._x = x;
        el._y = y;
        el.style.transform = `translate3d(${(x - originX) * stepX}px, ${(y - originY) * stepY}px, 0)`;
      }

      const p = key(x, y);
      const oob =
        boardLimit > 0 &&
        (x < 0 || x >= boardLimit || y < 0 || y >= boardLimit);
      const owner = stones.get(p),
        latest = p === last,
        isPending = !owner && !oob && p === pending;
      const pieceSkin = owner ? skins[owner] : isPending ? skins[turn] : "";
      const ord = owner && moveOrder ? moveOrder.get(p) || 0 : 0;
      const cellState = owner
        ? owner + ":" + pieceSkin + (ord ? "#" + ord : "")
        : isPending
          ? "p" + turn + ":" + pieceSkin
          : "0";

      if (el._cell !== p || el._state !== cellState || latest || isPending) {
        if (el._cell !== p) {
          el._cell = p;
          el.dataset.cell = p;
        }
        el.ariaLabel =
          p +
          (owner === 1 ? " X" : owner === 2 ? " O" : "") +
          (latest ? " · Nước vừa đi" : "") +
          (isPending ? " · Chạm lại để đánh" : "");
      }

      if (el._state !== cellState) {
        el._state = cellState;
        el.innerHTML = owner
          ? markHTML(owner, pieceSkin, false) +
            (ord ? `<i class="move-num">${ord}</i>` : "")
          : isPending
            ? markHTML(turn, pieceSkin, true)
            : "";
      }

      let cls = "cell";
      if (oob) {
        cls += " oob";
      } else {
        if (boardLimit > 0) {
          if (x === 0) cls += " b-left";
          if (x === boardLimit - 1) cls += " b-right";
          if (y === 0) cls += " b-top";
          if (y === boardLimit - 1) cls += " b-bottom";
        }
        if (latest) cls += p === freshCell ? " last fresh" : " last";
        if (line?.includes(p)) cls += " won";
        if (p === hintCell && !owner) cls += " hint-cell";
        if (isPending) cls += " pending";
        else if (!owner) {
          if (pending && (x === px || y === py)) cls += " guide";
          if ((x - 7) % 5 === 0 && (y - 7) % 5 === 0) cls += " anchor";
        }
      }
      if (el._cls !== cls) {
        el._cls = cls;
        el.className = cls;
      }

      const dis = String(!playable || !!owner || oob);
      if (el._dis !== dis) {
        el._dis = dis;
        el.setAttribute("aria-disabled", dis);
      }

      const tab = (inView ? x === lx && y === ly : x === midX && y === midY)
        ? 0
        : -1;
      if (el._tab !== tab) {
        el._tab = tab;
        el.tabIndex = tab;
      }
    }
  }
}

export function setSkins(xSkin, oSkin) {
  skins = { 1: xSkin || "basic", 2: oSkin || "basic" };
  renderCells(true);
}

export function setBoardLimit(limit = 0) {
  boardLimit = limit > 0 ? limit : 0;
  board.classList.toggle("bounded", boardLimit > 0);
  renderCells(true);
}

export function setHintCell(cellKey) {
  hintCell = cellKey || null;
  renderCells(true);
  if (hintCell) focusOn(hintCell, true);
}

export function setMoveNumbers(movesList) {
  if (!movesList) {
    moveOrder = null;
  } else {
    moveOrder = new Map();
    movesList.forEach((p, idx) => moveOrder.set(p, idx + 1));
  }
  renderCells(true);
}

export function setZoom(delta) {
  const next = Math.max(0, Math.min(ZOOM_STEPS.length - 1, zoomIndex + delta));
  if (next === zoomIndex) return;
  stopAnim();
  zoomIndex = next;
  notifyZoom();
  measure(true);
}

export function initZoom(index) {
  if (Number.isInteger(index) && index >= 0 && index < ZOOM_STEPS.length) {
    zoomIndex = index;
  }
  notifyZoom();
}

export function confirmPending() {
  if (!pending || !playable || state?.board.has(pending)) {
    setPending(null);
    renderCells(true);
    return;
  }
  const p = pending;
  setPending(null);
  navigator.vibrate?.(12);
  moveFn(p);
}

export function cancelPending() {
  if (!pending) return;
  setPending(null);
  renderCells(true);
}

export function setupBoard(move, options = {}) {
  moveFn = move;
  hooks = { ...hooks, ...options };
  setBoardProjector((wx, wy) => {
    const br = board.getBoundingClientRect();
    const el = cells[mod(wy, totalRows) * totalCols + mod(wx, totalCols)];
    if (el && el._x === wx && el._y === wy) {
      const er = el.getBoundingClientRect();
      if (er.width > 0) {
        return {
          x: er.left + er.width / 2,
          y: er.top + er.height / 2,
          cell: er.width,
          clip: br,
        };
      }
    }
    return {
      x: br.left + 1 + (wx + 0.5 - camX) * stepX,
      y: br.top + 1 + (wy + 0.5 - camY) * stepY,
      cell: stepX,
      clip: br,
    };
  });
  buildCells();
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => measure(true)).observe(board);
  }
  compactQuery.addEventListener?.("change", () => measure(true));

  const pinchDist = () => {
    const pts = [...pointers.values()];
    if (pts.length < 2) return 0;
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  };

  const flushDrag = () => {
    dragRaf = 0;
    if (!pendingCam) return;
    const [x, y] = pendingCam;
    pendingCam = null;
    setCamera(x, y);
  };

  // Prevent iOS Safari elastic page scroll from hijacking board drags
  board.addEventListener("touchmove", (e) => e.preventDefault(), {
    passive: false,
  });

  board.onpointerdown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const wasFastGlide =
      anim?.kind === "inertia" && Math.hypot(anim.vx, anim.vy) > 0.004;
    stopAnim();
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      skip = wasFastGlide;
      pinch = null;
      drag = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        originX: e.clientX,
        originY: e.clientY,
        originCamX: camX,
        originCamY: camY,
        active: false,
        lastX: e.clientX,
        lastY: e.clientY,
        lastT: performance.now(),
        vx: 0,
        vy: 0,
        threshold: e.pointerType === "touch" ? 9 : 6,
      };
    } else if (pointers.size === 2) {
      skip = true;
      drag = null;
      board.classList.remove("moving");
      setDragging(false);
      pinch = { dist: pinchDist() };
    } else {
      skip = true;
      drag = null;
      pinch = null;
      board.classList.remove("moving");
    }
  };

  board.onpointermove = (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2 && pinch && compactQuery.matches) {
      const dist = pinchDist();
      if (pinch.dist > 10 && dist > 10) {
        if (dist / pinch.dist > 1.22) {
          setZoom(1);
          pinch.dist = dist;
        } else if (dist / pinch.dist < 0.82) {
          setZoom(-1);
          pinch.dist = dist;
        }
      }
      return;
    }
    if (!drag || drag.id !== e.pointerId) return;
    const now = performance.now();
    if (!drag.active) {
      const dx0 = e.clientX - drag.startX,
        dy0 = e.clientY - drag.startY;
      if (Math.hypot(dx0, dy0) < drag.threshold) return;
      drag.active = true;
      skip = true;
      drag.originX = e.clientX;
      drag.originY = e.clientY;
      drag.originCamX = camX;
      drag.originCamY = camY;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.lastT = now;
      try {
        board.setPointerCapture(e.pointerId);
      } catch {}
      board.classList.add("moving");
      setDragging(true);
      return;
    }

    const dt = now - drag.lastT;
    if (dt > 0) {
      const instVx = -(e.clientX - drag.lastX) / stepX / dt,
        instVy = -(e.clientY - drag.lastY) / stepY / dt;
      const blend = Math.min(1, dt / 18);
      drag.vx = drag.vx * (1 - blend * 0.65) + instVx * (blend * 0.65);
      drag.vy = drag.vy * (1 - blend * 0.65) + instVy * (blend * 0.65);
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.lastT = now;
    }

    pendingCam = [
      drag.originCamX - (e.clientX - drag.originX) / stepX,
      drag.originCamY - (e.clientY - drag.originY) / stepY,
    ];
    if (!dragRaf) dragRaf = requestAnimationFrame(flushDrag);
  };

  const finish = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (drag?.id === e.pointerId) {
      const wasActive = drag.active;
      const vx = drag.vx,
        vy = drag.vy,
        idleMs = performance.now() - drag.lastT;
      if (dragRaf) {
        cancelAnimationFrame(dragRaf);
        flushDrag();
      }
      drag = null;
      board.classList.remove("moving");
      setDragging(false);
      if (wasActive && e.type === "pointerup" && idleMs < 95) {
        startInertia(vx, vy);
      }
    }
  };
  window.addEventListener("pointerup", finish);
  window.addEventListener("pointercancel", finish);

  locate.onclick = () => {
    focusOn(state?.last, true);
    if (reducedMotion()) return;
    setTimeout(() => {
      const el =
        board.querySelector(".last") ??
        grid.querySelector(`[data-cell="${state?.last ?? "7,7"}"]`);
      el?.animate?.(
        [
          { boxShadow: "inset 0 0 0 4px #ffb322" },
          { boxShadow: "inset 0 0 0 1px #ffb322" },
        ],
        { duration: 480, iterations: 2 },
      );
    }, 180);
  };
  notifyZoom();
}

export function setBoardPrefs({
  autoFollow: af,
  highlightLast,
  showGridDots,
  defaultZoom,
} = {}) {
  if (typeof af === "boolean") autoFollow = af;
  if (typeof highlightLast === "boolean") {
    board.classList.toggle("hide-last", !highlightLast);
  }
  if (typeof showGridDots === "boolean") {
    board.classList.toggle("show-dots", showGridDots);
  }
  if (typeof defaultZoom === "number") {
    const clamped = Math.max(0, Math.min(ZOOM_STEPS.length - 1, defaultZoom));
    defaultZoomIndex = clamped;
    if (zoomIndex !== clamped) {
      zoomIndex = clamped;
      if (state) measure(true);
      notifyZoom();
    }
  }
}

export function paintBoard(next, canPlay, reset) {
  const prevLast = state?.last;
  const changed = reset || prevLast !== next.last;
  state = next;
  playable = canPlay;
  if (reset) {
    stopAnim();
    clearBoardFX();
    setPending(null);
    freshCell = null;
    hintCell = null;
    originX = 0;
    originY = 0;
    measure(false);
  }
  if (changed) {
    if (drag) skip = true;
    drag = null;
    board.classList.remove("moving");
    setPending(null);
    hintCell = null;
    freshCell = reset ? null : (next.last ?? null);
    if (next.last) {
      const [x, y] = coords(next.last);
      const owner = next.board.get(next.last);
      if (next.line) {
        renderCells(true);
        focusOn(next.line[2], !reset);
        if (!reset && owner) {
          celebrateLineWorld(next.line.map(coords), owner, skins[owner]);
        }
      } else {
        const mx = Math.min(3, Math.max(1, Math.floor((cols - 1) / 3))),
          my = Math.min(4, Math.max(2, Math.floor(rows / 4)));
        const offScreen =
          x < camX ||
          x > camX + cols - 1 ||
          y < camY ||
          y > camY + rows - 1;
        let destX = camX,
          destY = camY;
        if (offScreen) {
          destX = x - Math.floor(cols / 2);
          destY = y - Math.floor(rows / 2);
        } else {
          if (x < camX + mx) destX = Math.floor(x - mx);
          else if (x > camX + cols - 1 - mx)
            destX = Math.ceil(x - cols + 1 + mx);
          if (y < camY + my) destY = Math.floor(y - my);
          else if (y > camY + rows - 1 - my)
            destY = Math.ceil(y - rows + 1 + my);
        }
        renderCells(true);
        if (reset) setCamera(destX, destY, true);
        else {
          if (autoFollow && Math.hypot(destX - camX, destY - camY) > 0.05) {
            animateTo(destX, destY);
          }
          if (owner) burstAtWorld(x, y, owner, skins[owner]);
        }
      }
    } else {
      focusOn("7,7", false);
    }
  } else {
    renderCells(true);
  }
}
