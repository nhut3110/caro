import { rpc } from "../src/rooms.js";
import assert from "node:assert/strict";
const [x, o, z] = Array.from({ length: 3 }, () => crypto.randomUUID());
let g = await rpc("create", x);
const call = (action, token, cell) =>
  rpc(
    action,
    token,
    g.room,
    g.rev,
    typeof cell === "number"
      ? (cell % 15) - 2 + "," + (Math.floor(cell / 15) - 3)
      : cell,
  );
try {
  assert.equal(g.ready, false);
  await assert.rejects(call("move", x, 10), /INVALID_MOVE/);
  g = await call("join", o);
  assert.equal(g.seat, 2);
  await assert.rejects(call("join", z), /FULL_ROOM/);
  assert.deepEqual(await call("sync", z), { closed: true });
  await assert.rejects(call("move", o, 1), /INVALID_MOVE/);
  await assert.rejects(call("move", x, "01,1"), /INVALID_MOVE/);
  const results = await Promise.allSettled([
    call("move", x, 0),
    call("move", x, 0),
  ]);
  assert.equal(results.filter((r) => r.status === "fulfilled").length, 1);
  g = await call("sync", o);
  await assert.rejects(call("move", o, 0), /INVALID_MOVE/);
  for (const cell of [1, 16, 2, 32, 3, 48, 4, 64])
    g = await call("move", g.moves.length % 2 ? o : x, cell);
  assert.equal(g.result, 1);
  await assert.rejects(call("move", o, 5), /INVALID_MOVE/);
  g = await call("again", x);
  g = await call("again", o);
  assert.equal(g.round, 2);
  assert.equal(g.seat, 1);
  assert.deepEqual(g.moves, []);
  for (let i = 0; i < 9; i++)
    g = await call(
      "move",
      i % 2 ? x : o,
      i % 2 ? i + ",124" : 123456 + i / 2 + "," + (-654321 - i / 2),
    );
  assert.equal(g.result, 1);
  assert.deepEqual((await call("sync", x)).moves, g.moves);
  console.log("Supabase room, authorization, race, moves, victory, rematch OK");
} finally {
  await call("leave", x);
}
assert.deepEqual(await call("sync", o), { closed: true });
