import test from "node:test";
import assert from "node:assert/strict";
import { analyze, bot } from "../src/game.js";
for (const step of [1, 15, 16, 14])
  test("detect five, step " + step, () => {
    const moves = [
      60,
      1,
      60 + step,
      2,
      60 + step * 2,
      3,
      60 + step * 3,
      4,
      60 + step * 4,
    ];
    if (step === 14) for (let i = 0; i < 9; i += 2) moves[i] += 4;
    assert.equal(analyze(moves.slice(0, -1)).result, 0);
    assert.equal(analyze(moves).result, 1);
    assert.equal(analyze([222, ...moves]).result, 2);
  });
test("no row wrapping", () =>
  assert.equal(analyze([12, 1, 13, 2, 14, 3, 15, 4, 16]).result, 0));
test("blocked ends and six in a row win", () =>
  assert.equal(analyze([1, 0, 2, 7, 3, 21, 5, 23, 6, 25, 4]).result, 1));
test("bot takes win before block", () =>
  assert.equal(bot([0, 15, 1, 16, 2, 17, 3, 18, 101]), 19));
test("bot blocks an internal gap", () =>
  assert.equal(bot([0, 21, 1, 28, 3, 110, 4]), 2));
test("full board draw", () => {
  const a = [],
    b = [];
  for (let i = 0; i < 225; i++)
    (((i % 15) + 2 * Math.floor(i / 15)) % 4 < 2 ? a : b).push(i);
  const m = a.flatMap((i, k) => [i, b[k]]).filter((i) => i !== undefined);
  assert.equal(analyze(m).result, 3);
  assert.equal(bot(m), null);
});
