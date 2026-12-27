import test from "node:test";
import assert from "node:assert/strict";
import { analyze, bot, axes, key } from "../src/game.js";
for (const [dx, dy] of axes)
  test("win across coordinates " + dx + "," + dy, () => {
    const moves = [];
    for (let k = -2; k <= 2; k++) {
      moves.push(key(k * dx - 500000, 900000 + k * dy));
      if (k !== 2) moves.push(key(17, k));
    }
    assert.equal(analyze(moves.slice(0, -1)).result, 0);
    assert.equal(analyze(moves).result, 1);
    assert.equal(analyze(["-999,1000", ...moves]).result, 2);
  });
const row = (m) => m.map((i) => key(i % 15, Math.floor(i / 15)));
test("no row wrapping", () =>
  assert.equal(analyze(row([12, 1, 13, 2, 14, 3, 15, 4, 16])).result, 0));
test("blocked and overline", () =>
  assert.equal(analyze(row([1, 0, 2, 7, 3, 21, 5, 23, 6, 25, 4])).result, 1));
test("bot takes win before block", () =>
  assert.ok(
    ["4,1", "-1,1"].includes(bot(row([0, 15, 1, 16, 2, 17, 3, 18, 101]))),
  ));
test("bot blocks gap", () =>
  assert.equal(bot(row([0, 21, 1, 28, 3, 110, 4])), "2,0"));
test("bot handles negative coordinates", () =>
  assert.equal(
    bot(["-3,2", "11,14", "-2,2", "10000,4", "0,2", "-2300,6", "1,2"]),
    "-1,2",
  ));
test("no draw at 225", () => {
  const a = [],
    b = [];
  for (let i = 0; i < 225; i++)
    (((i % 15) + 2 * Math.floor(i / 15)) % 4 < 2 ? a : b).push(i);
  const moves = row(
    a.flatMap((i, k) => [i, b[k]]).filter((i) => i !== undefined),
  );
  assert.equal(analyze(moves).result, 0);
  assert.ok(!moves.includes(bot(moves)));
  assert.equal(analyze([...moves, "15,19"]).board.size, 226);
});
test("blockTwoEnds rule ignores 5 blocked on both ends, allows 1-open or 6+", () => {
  // O at (0,0) and (6,0), X at (1,0)..(5,0) -> blocked on both ends
  const blocked = [
    "1,0",
    "0,0",
    "2,0",
    "6,0",
    "3,0",
    "10,10",
    "4,0",
    "10,11",
    "5,0",
  ];
  assert.equal(analyze(blocked).result, 1);
  assert.equal(analyze(blocked, { blockTwoEnds: true }).result, 0);
  // Open on right end (no O at 6,0) -> wins even with blockTwoEnds
  const openOne = [
    "1,0",
    "0,0",
    "2,0",
    "10,10",
    "3,0",
    "10,11",
    "4,0",
    "10,12",
    "5,0",
  ];
  assert.equal(analyze(openOne, { blockTwoEnds: true }).result, 1);
  // 6 in a row blocked on both ends -> wins with blockTwoEnds
  const overline = [
    "1,0",
    "0,0",
    "2,0",
    "7,0",
    "3,0",
    "10,10",
    "4,0",
    "10,11",
    "6,0",
    "10,12",
    "5,0",
  ];
  assert.equal(analyze(overline, { blockTwoEnds: true }).result, 1);
});
