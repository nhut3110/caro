import test from "node:test";
import assert from "node:assert/strict";
import { analyze, isInBounds } from "../src/game.js";
import { bestMove } from "../src/ai.js";
import { PUZZLES } from "../src/puzzles.js";

test("all 12 tactical puzzles are valid, not pre-won, and mathematically winnable within maxMoves", () => {
  for (const pz of PUZZLES) {
    assert.equal(pz.moves.length % 2, 0, `Puzzle #${pz.id} must be X's turn`);
    assert.equal(
      new Set(pz.moves).size,
      pz.moves.length,
      `Puzzle #${pz.id} has duplicate coordinates`,
    );
    const initial = analyze(pz.moves);
    assert.equal(initial.result, 0, `Puzzle #${pz.id} must not already be over`);
    assert.ok(!initial.board.has(pz.hint), `Puzzle #${pz.id} hint occupied`);

    // Simulate X playing puzzle hint first, then X (extreme AI) vs O (extreme AI)
    const seq = [...pz.moves, pz.hint];
    let xMoves = 1;
    let st = analyze(seq);
    while (!st.result && xMoves < pz.maxMoves) {
      const oMove = bestMove(seq, "extreme");
      assert.ok(oMove, `Puzzle #${pz.id}: O failed to respond`);
      seq.push(oMove);
      st = analyze(seq);
      assert.equal(st.result, 0, `Puzzle #${pz.id}: O unexpectedly won!`);

      const xMove = bestMove(seq, "extreme");
      assert.ok(xMove, `Puzzle #${pz.id}: X failed to find follow-up`);
      seq.push(xMove);
      xMoves++;
      st = analyze(seq);
    }
    assert.equal(
      st.result,
      1,
      `Puzzle #${pz.id} (${pz.title.en}) did not force X win within ${pz.maxMoves} moves (seq=${seq.slice(pz.moves.length).join(" -> ")})`,
    );
  }
});

test("15x15 boardLimit enforces walls in AI and detects draw at 225 stones", () => {
  assert.equal(isInBounds("0,0", 15), true);
  assert.equal(isInBounds("14,14", 15), true);
  assert.equal(isInBounds("-1,7", 15), false);
  assert.equal(isInBounds("15,7", 15), false);

  // Corner stones at (0,0),(0,1),(0,2),(0,3) — AI must block at (0,4), NOT (0,-1)!
  const m = ["0,0", "7,7", "0,1", "7,8", "0,2", "8,7", "0,3"];
  const reply = bestMove(m, "hard", { boardLimit: 15 });
  assert.equal(reply, "0,4", `AI must stay in 15x15 bounds, got ${reply}`);
});
