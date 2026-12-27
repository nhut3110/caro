export const N = 15;
export const key = (x, y) => x + "," + y;
export const coords = (i) => i.split(",").map(Number);
export const axes = [
  [1, 0],
  [0, 1],
  [1, 1],
  [1, -1],
];
const offset = (x, y, dx, dy, n) => key(x + n * dx, y + n * dy);
function winning(board, last) {
  if (!last) return;
  const [x, y] = coords(last),
    player = board.get(last);
  for (const [dx, dy] of axes) {
    const line = [];
    for (let n = -4; n <= 4; n++) {
      const p = offset(x, y, dx, dy, n);
      if (board.get(p) !== player) line.length = 0;
      else line.push(p);
      if (line.length === 5) return line;
    }
  }
}
export function analyze(moves) {
  const board = new Map();
  moves.forEach((p, k) => board.set(p, 1 + (k % 2)));
  const last = moves.at(-1),
    line = winning(board, last);
  return {
    board,
    last,
    line,
    turn: 1 + (moves.length % 2),
    result: line ? board.get(last) : 0,
  };
}
// Accumulate each occupied five-cell window once, independent of the area between moves.
export function bot(moves) {
  const { board, result, last } = analyze(moves);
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
          theirs = 0;
        const empty = [];
        for (let j = k; j < k + 5; j++) {
          const pos = offset(x, y, dx, dy, j),
            owner = board.get(pos);
          if (owner === 1) theirs++;
          else if (owner === 2) ours++;
          else empty.push(pos);
        }
        if (ours && theirs) continue;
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
  return choice;
}
