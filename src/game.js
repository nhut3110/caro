export const N = 15;
const inside = (x, y) => x >= 0 && x < N && y >= 0 && y < N;
const axes = [
  [1, 0],
  [0, 1],
  [1, 1],
  [1, -1],
];
// Index each five-cell window once. Checking a move touches at most 20 windows.
const windows = Array.from({ length: N * N }, () => []);
for (let y = 0; y < N; y++)
  for (let x = 0; x < N; x++)
    for (const [dx, dy] of axes) {
      if (!inside(x + 4 * dx, y + 4 * dy)) continue;
      const line = Array.from(
        { length: 5 },
        (_, k) => x + k * dx + (y + k * dy) * N,
      );
      for (const i of line) windows[i].push(line);
    }
export function analyze(moves) {
  const board = new Uint8Array(N * N);
  moves.forEach((i, k) => (board[i] = 1 + (k % 2)));
  const last = moves.at(-1);
  const line = windows[last]?.find((l) =>
    l.every((i) => board[i] === board[last]),
  );
  return {
    board,
    last,
    line,
    turn: 1 + (moves.length % 2),
    result: line ? board[last] : moves.length === N * N ? 3 : 0,
  };
}
export function bot(moves) {
  const { board, result } = analyze(moves);
  if (result) return null;
  let best = -Infinity,
    choice;
  for (let i = 0; i < board.length; i++) {
    if (board[i]) continue;
    let score =
      -(Math.abs((i % N) - 7) + Math.abs(Math.floor(i / N) - 7)) * 0.08;
    for (const line of windows[i]) {
      let ours = 0,
        theirs = 0;
      for (const p of line) {
        if (board[p] === 1) theirs++;
        if (board[p] === 2) ours++;
      }
      if (!theirs) score += [0, 2, 20, 350, 1e7][ours];
      if (!ours) score += [0, 1, 18, 300, 1e5][theirs];
    }
    if (score > best) {
      choice = i;
      best = score;
    }
  }
  return choice;
}
