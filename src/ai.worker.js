import { bestMove } from "./ai.js";

self.onmessage = ({ data }) => {
  const move = bestMove(data.moves, data.level, data.opts || {});
  self.postMessage({ id: data.id, move });
};
