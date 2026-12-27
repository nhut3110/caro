import test from "node:test";
import assert from "node:assert/strict";
import { analyze } from "../src/game.js";
import { bestMove } from "../src/ai.js";

// Helper to build a valid alternating move list from X and O coordinates.
// Pads with distant irrelevant moves if one side has fewer stones.
function buildPosition(xs, os, turn = 2) {
  const xList = [...xs];
  const oList = [...os];
  let pad = 0;
  // Turn 1 (X to move): len(X) === len(O)
  // Turn 2 (O to move): len(X) === len(O) + 1
  const targetO = turn === 2 ? xList.length - 1 : xList.length;
  while (oList.length < targetO) oList.push(`-10,${10 + pad++}`);
  const targetX = turn === 2 ? oList.length + 1 : oList.length;
  while (xList.length < targetX) xList.push(`20,${10 + pad++}`);
  const moves = [];
  for (let i = 0; i < xList.length; i++) {
    moves.push(xList[i]);
    if (i < oList.length) moves.push(oList[i]);
  }
  assert.equal(analyze(moves).turn, turn);
  assert.equal(analyze(moves).result, 0);
  return moves;
}

for (const level of ["easy", "medium", "hard", "extreme"]) {
  test(`[${level}] takes immediate 5-in-a-row win`, () => {
    const moves = buildPosition(
      ["0,0", "1,0", "2,0", "3,0", "0,5"],
      ["5,5", "6,5", "7,5", "8,5"],
      2,
    );
    const mv = bestMove(moves, level);
    assert.ok(["4,5", "9,5"].includes(mv), `Expected win at 4,5 or 9,5, got ${mv}`);
  });

  test(`[${level}] blocks immediate gapped 4-in-a-row threat`, () => {
    const moves = buildPosition(
      ["4,4", "5,4", "7,4", "8,4"],
      ["0,0", "1,1", "2,2"],
      2,
    );
    assert.equal(bestMove(moves, level), "6,4");
  });
}

for (const level of ["medium", "hard", "extreme"]) {
  test(`[${level}] blocks opponent broken open-3 (_X_XX_)`, () => {
    // X has 5,7  7,7  8,7 -> playing 6,7 creates _XXXX_ (unstoppable open-4)!
    const moves = buildPosition(["5,7", "7,7", "8,7"], ["2,2", "3,3"], 2);
    const mv = bestMove(moves, level);
    assert.ok(
      ["6,7", "4,7", "9,7"].includes(mv),
      `Expected block of broken open-3, got ${mv}`,
    );
  });

  test(`[${level}] creates unstoppable open-4 when available`, () => {
    // O has 5,5  6,5  7,5 open on both sides; X only has 2 stones
    const moves = buildPosition(
      ["0,0", "1,0", "0,2", "1,2"],
      ["5,5", "6,5", "7,5"],
      2,
    );
    const mv = bestMove(moves, level);
    assert.ok(["4,5", "8,5"].includes(mv), `Expected open-4 at 4,5 or 8,5, got ${mv}`);
  });
}

for (const level of ["hard", "extreme"]) {
  test(`[${level}] executes winning 4-3 fork`, () => {
    // O has horizontal 3 with one end blocked: X at 4,7; O at 5,7 6,7 7,7 (needs 8,7 for closed-4 at 9,7)
    // AND vertical 2 open: O at 8,5 8,6 -> playing 8,7 creates BOTH closed-4 (5..8,7) AND open-3 (8,5..8,7)!
    const moves = buildPosition(
      ["4,7", "1,1", "2,1", "1,2", "2,3", "3,4"],
      ["5,7", "6,7", "7,7", "8,5", "8,6"],
      2,
    );
    const mv = bestMove(moves, level);
    assert.equal(mv, "8,7");
  });

  test(`[${level}] executes winning double-3 (3x3) fork`, () => {
    // O has 6,7 7,7 (horizontal) and 8,5 8,6 (vertical), both completely open
    // Playing 8,7 creates TWO simultaneous open-3s (6,7-7,7-8,7 AND 8,5-8,6-8,7)!
    const moves = buildPosition(
      ["0,0", "0,3", "3,0", "3,3", "0,6"],
      ["6,7", "7,7", "8,5", "8,6"],
      2,
    );
    const mv = bestMove(moves, level);
    assert.equal(mv, "8,7");
  });

  test(`[${level}] finds multi-move forced VCF mating sequence`, () => {
    // O has a forced 2-step VCF:
    // Horizontal closed-4 threat: X at 3,7; O at 4,7 5,7 6,7 -> playing 7,7 forces X to 8,7.
    // Diagonal setup: O already has 6,6 5,5 (so after 7,7, O has 5,5 6,6 7,7 open diagonal!)
    // Playing 7,7 makes closed-4 horizontally (forcing X to 8,7) AND builds open-3 diagonally,
    // followed by 8,8 (or 4,4) creating unstoppable open-4!
    // Meanwhile X has an open-3 at 10,10 11,10 12,10 so O CANNOT play a slow move — O MUST use VCF!
    const moves = buildPosition(
      ["3,7", "10,10", "11,10", "12,10", "1,1", "2,1"],
      ["4,7", "5,7", "6,7", "5,5", "6,6"],
      2,
    );
    const mv = bestMove(moves, level);
    assert.equal(mv, "7,7");
  });
}

test("[extreme] defends against opponent's forced 4-3 / VCF threat", () => {
  // X threatens 8,7 (4-3 fork: blocked-end 3 at 4,7(O) 5,7 6,7 7,7 + open vertical 2 at 8,5 8,6)
  // O has no immediate attack, so O MUST block 8,7 (or 9,7) before X lands the unstoppable fork!
  const moves = buildPosition(
    ["5,7", "6,7", "7,7", "8,5", "8,6", "0,0"],
    ["4,7", "0,3", "3,0", "3,3", "0,6"],
    2,
  );
  const mv = bestMove(moves, "extreme");
  assert.ok(["8,7", "9,7"].includes(mv), `Expected defensive block of 4-3 fork at 8,7 or 9,7, got ${mv}`);
});

test("handles wildly scattered negative/large coordinates", () => {
  const mv = bestMove(
    ["-3,2", "11,14", "-2,2", "10000,4", "0,2", "-2300,6", "1,2"],
    "extreme",
  );
  assert.equal(mv, "-1,2");
});

test("AI strength benchmark: hard & extreme decisively beat easy", () => {
  function playMatch(levelX, levelO, maxMoves = 70) {
    const moves = ["7,7"];
    for (let k = 1; k < maxMoves; k++) {
      const turn = 1 + (moves.length % 2);
      const lvl = turn === 1 ? levelX : levelO;
      const mv = bestMove(moves, lvl);
      assert.ok(mv && !moves.includes(mv), "AI returned invalid move: " + mv);
      moves.push(mv);
      const res = analyze(moves).result;
      if (res) return { winner: res, length: moves.length };
    }
    return { winner: 0, length: moves.length };
  }

  // Run 4 games: Hard as O vs Easy as X (2 games) and Extreme as O vs Easy as X (2 games)
  let strongWins = 0;
  for (let i = 0; i < 2; i++) {
    const r1 = playMatch("easy", "hard");
    if (r1.winner === 2) strongWins++;
    const r2 = playMatch("easy", "extreme");
    if (r2.winner === 2) strongWins++;
  }
  assert.ok(
    strongWins >= 3,
    `Expected Hard/Extreme to win at least 3/4 games even playing second vs Easy, got ${strongWins}/4`,
  );
});
