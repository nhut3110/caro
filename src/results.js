import { markHTML, skinById } from "./cosmetics.js";
import { levelById } from "./ai.js";
import { startResultFX, stopResultFX } from "./fx.js";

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
async function celebrate() {
  if (!sound || !victory) return;
  const track = sound.createBufferSource();
  source = track;
  const buffer = await victory;
  if (!buffer || source !== track) return;
  track.buffer = buffer;
  const volume = sound.createGain();
  volume.gain.value = 0.78;
  track.connect(volume).connect(sound.destination);
  track.start();
}
export function resultView({
  g,
  result,
  win,
  play,
  leave,
  popup,
  icons,
  music,
  skinId = "basic",
  winnerSkin = "basic",
  onLoseAudio,
  demo = false,
}) {
  const skin = skinById(skinId);
  const title =
    result === 3
      ? "Hòa!"
      : g.mode === "local"
        ? "Người chơi " + result + " thắng!"
        : win
          ? "Bạn thắng!"
          : "Bạn thua rồi!";
  const illustration = win ? "/cup.svg" : "/hero.svg";
  const badge =
    skin.id !== "basic"
      ? `<div class="result-badge">${win ? "✨" : "💫"} ${skin.name}</div>`
      : "";
  const finishClass =
    "finish skin-" +
    skin.id +
    (win ? " is-win" : " is-lose lose-" + skin.loseEffect);
  const mark =
    result === 3 ? "" : markHTML(result === 1 ? 1 : 2, winnerSkin, false);
  const lvlTag =
    g.mode === "bot" && g.level ? "<b></b>" + levelById(g.level).name : "";
  popup(
    title,
    `<div class="${finishClass}" id="finish">
   <div class="prize"><img src="${illustration}" alt=""></div>
   ${badge}
   <div class="summary">${mark}<span>${result === 3 ? "Hòa" : result === 1 ? "X thắng" : "O thắng"}</span><b></b>${g.moves.length} nước đi${lvlTag}</div>
   <div id="vote" role="status"></div>
   ${
     demo
       ? '<button class="primary" id="rematch"><i data-lucide="palette"></i><span>Quay lại Giao diện</span></button>'
       : `<button class="primary" id="rematch"><i data-lucide="rotate-cw"></i><span></span></button>
   <button class="secondary" id="return"><i data-lucide="house"></i>Về trang chủ</button>
   <button id="review"><i data-lucide="eye"></i>Xem lại bàn cờ</button>`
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
    };
  icons();
  if (win && music && !demo) celebrate();
  if (!win && music) onLoseAudio?.(skin.id);
  requestAnimationFrame(() => startResultFX($("confetti"), win, skin.id));
  $("rematch").focus({ preventScroll: true });
}
export function refreshResult(g) {
  if (!$("finish") || !$("return")) return;
  const voted = g.votes?.includes(g.seat);
  const disabled = g.closed || g.busy || voted || g.lost;
  $("rematch").disabled = !!disabled;
  $("rematch").hidden = !!g.closed;
  $("rematch").querySelector("span").textContent = voted
    ? "Đang chờ…"
    : g.room
      ? "Tái đấu"
      : "Chơi lại";
  $("vote").textContent = g.closed
    ? "Phòng đã đóng"
    : g.lost
      ? "Đang kết nối lại…"
      : voted
        ? "Đã gửi lời mời tái đấu"
        : g.votes?.length
          ? "Đối thủ muốn tái đấu"
          : "";
}
