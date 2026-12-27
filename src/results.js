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
function shower() {
  const colors = ["#ffba18", "#2f8aff", "#16c8a5", "#ff6562", "#9664f6"];
  const wrap = $("confetti");
  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("i");
    piece.style.cssText =
      "left:" +
      Math.random() * 100 +
      "%;background:" +
      colors[i % 5] +
      ";animation-delay:" +
      Math.random() * 0.55 +
      "s;--drift:" +
      (Math.random() * 110 - 55) +
      "px;animation-duration:" +
      (1.1 + Math.random() * 1.2) +
      "s";
    wrap.append(piece);
  }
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
}) {
  const title =
    result === 3
      ? "Hòa!"
      : g.mode === "local"
        ? "Người chơi " + result + " thắng!"
        : win
          ? "Bạn thắng!"
          : "Bạn thua rồi!";
  const illustration = win ? "/cup.svg" : "/hero.svg";
  popup(
    title,
    `<div class="finish" id="finish">
   <div class="prize"><img src="${illustration}" alt=""></div>
   <div class="summary"><span class="mark ${result === 1 ? "x" : "o"}"></span><span>${result === 3 ? "Hòa" : result === 1 ? "X thắng" : "O thắng"}</span><b></b>${g.moves.length} nước đi</div>
   <div id="vote" role="status"></div>
   <button class="primary" id="rematch"><i data-lucide="rotate-cw"></i><span></span></button>
   <button class="secondary" id="return"><i data-lucide="house"></i>Về trang chủ</button>
   <button id="review"><i data-lucide="eye"></i>Xem lại bàn cờ</button>
   <div id="confetti" aria-hidden="true"></div>
 </div>`,
  );
  $("rematch").onclick = play;
  $("return").onclick = leave;
  $("review").onclick = () => document.querySelector("dialog").close();
  icons();
  if (win && music) celebrate();
  if (win && !matchMedia("(prefers-reduced-motion: reduce)").matches) shower();
  $("rematch").focus({ preventScroll: true });
}
export function refreshResult(g) {
  if (!$("finish")) return;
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
