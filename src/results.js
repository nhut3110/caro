import { markHTML, skinById } from "./cosmetics.js";
import { levelById } from "./ai.js";
import { startResultFX, stopResultFX } from "./fx.js";
import { t, levelLabel, skinLabel } from "./i18n.js";

const $ = (id) => document.getElementById(id);
let victory, sound, source;
export function prepareMusic(context) {
  if (sound === context) return;
  sound = context;
  victory = fetch("/victory.mp3")
    .then((r) => r.arrayBuffer())
    .then((bytes) => context.decodeAudioData(bytes))
    .catch(() => null);
}
export function stopMusic() {
  stopResultFX();
  if (source?.buffer) source.stop();
  source = null;
}
async function celebrate(volScale = 1) {
  if (!sound || !victory || volScale <= 0.001) return;
  const track = sound.createBufferSource();
  source = track;
  const buffer = await victory;
  if (!buffer || source !== track) return;
  track.buffer = buffer;
  const volume = sound.createGain();
  volume.gain.value = 0.78 * Math.min(1.2, Math.max(0, volScale));
  track.connect(volume).connect(sound.destination);
  track.start();
}
export function resultView({
  g,
  result,
  win,
  play,
  leave,
  onReview,
  popup,
  icons,
  music,
  volume = 1,
  skinId = "basic",
  winnerSkin = "basic",
  timeout = false,
  customTitle = "",
  customSummary = "",
  rematchLabel = "",
  seriesLine = "",
  onLoseAudio,
  demo = false,
}) {
  const skin = skinById(skinId);
  const sLabel = skinLabel(skin);
  const markChar = result === 1 ? "X" : "O";
  const title =
    customTitle ||
    (result === 3
      ? t("resultDraw")
      : g.mode === "local"
        ? t("resultMarkWin", { mark: markChar })
        : win
          ? t("resultYouWin")
          : t("resultYouLose"));
  const illustration = win ? "/cup.svg" : "/hero.svg";
  const badge =
    skin.id !== "basic"
      ? `<div class="result-badge">${win ? "✨" : "💫"} ${sLabel.name}</div>`
      : "";
  const finishClass =
    "finish skin-" +
    skin.id +
    (win ? " is-win" : " is-lose lose-" + skin.loseEffect);
  const mark =
    result === 3 || result === 0
      ? ""
      : markHTML(result === 1 ? 1 : 2, winnerSkin, false);
  const lvlTag =
    g.mode === "bot" && g.level
      ? "<b></b>" + levelLabel(levelById(g.level)).name
      : "";
  const summaryText =
    customSummary ||
    (result === 3 ? t("draw") : t("winMark", { mark: markChar }));
  const timeTag = timeout ? "<b></b>⏱ " + t("resultTimeoutTag") : "";
  const seriesTag =
    seriesLine
      ? `<div class="result-series">${seriesLine}</div>`
      : g.room && g.series && g.series.me + g.series.opp > 0
        ? `<div class="result-series">${t("roundBadge", { n: g.round || 1 })} · ${t("seriesScore", { me: g.series.me, opp: g.series.opp })}</div>`
        : "";
  popup(
    title,
    `<div class="${finishClass}" id="finish">
   <div class="prize"><img src="${illustration}" alt=""></div>
   ${badge}
   ${seriesTag}
   <div class="summary">${mark}<span>${summaryText}</span><b></b>${t("resultMoves", { n: g.moves.length })}${lvlTag}${timeTag}</div>
   <div id="vote" role="status"></div>
   ${
     demo
       ? `<button class="primary" id="rematch"><i data-lucide="palette"></i><span>${t("resultBackStudio")}</span></button>`
       : `<button class="primary" id="rematch" data-custom-label="${rematchLabel.replaceAll('"', "&quot;")}"><i data-lucide="rotate-cw"></i><span>${rematchLabel || t("resultRematch")}</span></button>
   <button class="secondary" id="return"><i data-lucide="house"></i>${t("resultHome")}</button>
   <button id="review"><i data-lucide="eye"></i>${t("resultReview")}</button>`
   }
   <div id="confetti" aria-hidden="true"></div>
 </div>`,
  );
  $("rematch").onclick = play;
  if ($("return")) $("return").onclick = leave;
  if ($("review"))
    $("review").onclick = () => {
      stopResultFX();
      document.querySelector("dialog").close();
      onReview?.();
    };
  icons();
  if (win && music && !demo) celebrate(volume);
  if (!win && music) onLoseAudio?.(skin.id);
  requestAnimationFrame(() => startResultFX($("confetti"), win, skin.id));
  $("rematch").focus({ preventScroll: true });
}
export function refreshResult(g) {
  if (!$("finish") || !$("return")) return;
  const voted = !!g.votes?.includes(g.seat);
  const oppVoted = !!(g.room && g.votes?.length && !voted);
  const disabled = g.closed || g.busy || voted || g.lost;
  const rematchBtn = $("rematch");
  rematchBtn.disabled = !!disabled;
  rematchBtn.hidden = !!g.closed;
  rematchBtn.classList.toggle("rematch-pulse", oppVoted && !g.closed);
  const customLabel = rematchBtn.dataset.customLabel || "";
  rematchBtn.querySelector("span").textContent = voted
    ? t("resultWaitRematchCount")
    : oppVoted
      ? t("resultAcceptRematch")
      : customLabel || t("resultRematch");
  $("vote").textContent = g.closed
    ? t("roomClosed")
    : g.lost
      ? t("disconnected")
      : voted
        ? t("resultWaitRematch")
        : oppVoted
          ? t("resultOppRematch")
          : "";
}
