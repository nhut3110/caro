import { N, coords, key } from "./game.js";
const half = (N - 1) / 2;
const board = document.getElementById("board");
const locate = document.getElementById("locate");
const cells = [];
let left = 0,
  top = 0,
  drag,
  state,
  playable,
  skip = false;
function pan(x, y) {
  left = Math.max(-999999999, Math.min(999999999 - N + 1, x));
  top = Math.max(-999999999, Math.min(999999999 - N + 1, y));
  render();
}
function focusOn(p) {
  const [x, y] = coords(p ?? "7,7");
  pan(x - half, y - half);
}
function render() {
  if (!state) return;
  const { board: stones, last, line } = state;
  const [lx, ly] = coords(last ?? "7,7");
  const inView = lx >= left && ly >= top && lx < left + N && ly < top + N;
  locate.classList.toggle("away", !inView);
  for (let i = 0; i < cells.length; i++) {
    const el = cells[i],
      x = left + (i % N),
      y = top + Math.floor(i / N),
      p = key(x, y);
    const owner = stones.get(p),
      latest = p === last;
    if (el.dataset.cell !== p || el.value !== String(owner)) {
      el.dataset.cell = p;
      el.value = String(owner);
      el.innerHTML = owner
        ? '<span class="mark ' + (owner === 1 ? "x" : "o") + '"></span>'
        : "";
    }
    el.ariaLabel =
      p +
      (owner === 1 ? " X" : owner === 2 ? " O" : "") +
      (latest ? " · Nước vừa đi" : "");
    el.className = [
      latest ? "last" : "",
      line?.includes(p) ? "won" : "",
      !owner && (x - 7) % 5 === 0 && (y - 7) % 5 === 0 ? "anchor" : "",
    ]
      .join(" ")
      .trim();
    el.setAttribute("aria-disabled", String(!playable || !!owner));
    el.tabIndex = (inView ? x === lx && y === ly : i === 112) ? 0 : -1;
  }
}
export function setupBoard(move) {
  for (let i = 0; i < N * N; i++) {
    const el = document.createElement("button");
    el.onclick = (e) => {
      if (e.detail && skip) return;
      move(el.dataset.cell);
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
      const x = (i % N) + delta[0],
        y = Math.floor(i / N) + delta[1];
      const shift = (a) => (a < 0 ? -1 : a >= N ? 1 : 0);
      pan(left + shift(x), top + shift(y));
      const target = cells[x - shift(x) + N * (y - shift(y))];
      cells.forEach((b) => (b.tabIndex = b === target ? 0 : -1));
      target.focus({ preventScroll: true });
    };
    board.append(el);
    cells.push(el);
  }
  board.onpointerdown = (e) => {
    if (!e.isPrimary) {
      skip = true;
      drag = null;
      board.classList.remove("moving");
      return;
    }
    if (e.button !== 0) return;
    skip = false;
    drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      left,
      top,
      step: board.clientWidth / N,
    };
  };
  board.onpointermove = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (!skip && Math.hypot(dx, dy) < 8) return;
    if (!skip) {
      skip = true;
      board.setPointerCapture(e.pointerId);
      board.classList.add("moving");
    }
    const x = drag.left - Math.round(dx / drag.step),
      y = drag.top - Math.round(dy / drag.step);
    if (x !== left || y !== top) pan(x, y);
  };
  const finish = (e) => {
    if (drag?.id === e.pointerId) {
      drag = null;
      board.classList.remove("moving");
    }
  };
  window.addEventListener("pointerup", finish);
  window.addEventListener("pointercancel", finish);
  locate.onclick = () => {
    focusOn(state.last);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = board.querySelector(".last") ?? cells[112];
    el.animate?.(
      [
        { boxShadow: "inset 0 0 0 4px #ffb322" },
        { boxShadow: "inset 0 0 0 1px #ffb322" },
      ],
      { duration: 480, iterations: 2 },
    );
  };
}
export function paintBoard(next, canPlay, reset) {
  const changed = reset || state?.last !== next.last;
  state = next;
  playable = canPlay;
  if (reset) {
    left = 0;
    top = 0;
  }
  if (changed) {
    if (drag) skip = true;
    drag = null;
    board.classList.remove("moving");
    if (next.last) {
      const [x, y] = coords(next.last);
      // Keep a three-cell margin, but avoid shifting a central position.
      const follow = (a, start) =>
        a < start || a >= start + N
          ? a - half
          : Math.max(a - N + 4, Math.min(a - 3, start));
      if (next.line) focusOn(next.line[2]);
      else pan(follow(x, left), follow(y, top));
    } else pan(0, 0);
  } else render();
}
