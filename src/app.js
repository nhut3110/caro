import "./style.css";
import {
  createIcons,
  BookOpen,
  LocateFixed,
  RotateCw,
  House,
  Eye,
  LogOut,
  Play,
  Volume2,
  VolumeX,
  Bot,
  Globe,
  UsersRound,
  ArrowRight,
  ArrowLeft,
  Undo2,
  Link,
  X,
} from "lucide";
import { setupBoard, paintBoard } from "./board.js";
import {
  prepareMusic,
  stopMusic,
  resultView,
  refreshResult,
} from "./results.js";
import { analyze, bot } from "./game.js";
import { rpc, watch } from "./rooms.js";

const $ = (id) => document.getElementById(id);
const icons = () =>
  createIcons({
    icons: {
      BookOpen,
      LocateFixed,
      RotateCw,
      House,
      Eye,
      LogOut,
      Play,
      Volume2,
      VolumeX,
      Bot,
      Globe,
      UsersRound,
      ArrowRight,
      ArrowLeft,
      Undo2,
      Link,
      X,
    },
  });
const dialog = document.querySelector("dialog");
const store = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {}
  },
};
let audio,
  muted = store.get("mute") === "1",
  timer,
  botTimer,
  game,
  watcher,
  loading = false;
function soundUI() {
  $("sound").innerHTML =
    '<i data-lucide="' + (muted ? "volume-x" : "volume-2") + '"></i>';
  $("sound").ariaLabel = muted ? "Bật âm thanh" : "Tắt âm thanh";
  icons();
}
soundUI();
function beep(freq = 630) {
  if (muted) return;
  try {
    audio ??= new AudioContext();
    prepareMusic(audio);
    if (audio.state === "suspended") audio.resume();
    const osc = audio.createOscillator(),
      gain = audio.createGain(),
      t = audio.currentTime;
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.5, t + 0.09);
    gain.gain.setValueAtTime(0.095, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    osc.connect(gain).connect(audio.destination);
    osc.start();
    osc.stop(t + 0.15);
  } catch {}
}
$("sound").onclick = () => {
  muted = !muted;
  store.set("mute", muted ? "1" : "0");
  if (muted) stopMusic();
  soundUI();
  beep();
};
function popup(title, body) {
  $("popup").innerHTML =
    "<h2>" + title + "</h2>" + body + '<p role="alert" id="error"></p>';
  if (!dialog.open) dialog.showModal();
}
function toast(message) {
  clearTimeout(timer);
  if (dialog.open) {
    $("error").textContent = message;
    return;
  }
  $("toast").textContent = message;
  timer = setTimeout(() => ($("toast").textContent = ""), 2800);
}
$("how").onclick = () =>
  popup(
    "Luật chơi",
    "<p>Hai bên lần lượt đặt một quân vào ô trống trên bàn cờ. X đi trước.</p><p>Ai có ít nhất 5 quân liền nhau theo hàng ngang, dọc hoặc chéo sẽ thắng, kể cả khi bị chặn hai đầu.</p><p>Kéo bàn cờ để đi xa hơn. Ô viền vàng là nước mới nhất. Nhấn nút định vị để quay lại ô đó.</p>",
  );
dialog.onclick = (e) => {
  if (e.target === dialog && !loading) {
    const b = dialog.getBoundingClientRect();
    if (
      e.clientX < b.left ||
      e.clientX > b.right ||
      e.clientY < b.top ||
      e.clientY > b.bottom
    )
      dialog.close();
  }
};
dialog.onclose = () => {
  if (!game && location.search) history.replaceState(null, "", "/");
};
dialog.oncancel = (e) => {
  if (loading) e.preventDefault();
};
dialog.onsubmit = (e) => {
  if (loading) e.preventDefault();
};
setupBoard(move);
let resultTimer;
function clearEnd() {
  clearTimeout(resultTimer);
  stopMusic();
  if ($("finish")) {
    dialog.close();
    $("popup").replaceChildren();
  }
}
function showEnd(g, first) {
  if (game !== g || g.closed || g.busy || !g.checked || g.leaving) return;
  const win = g.checked !== 3 && (!g.seat || g.checked === g.seat);
  resultView({
    g,
    result: g.checked,
    win,
    popup,
    icons,
    play: () => {
      stopMusic();
      if (g.room) send(g, "again");
      else offline(g.mode);
    },
    leave: () => exitGame(g),
    music: first && !muted,
  });
  refreshResult(g);
}
function allowed(g, state) {
  return (
    !g.result &&
    !state.result &&
    !g.lost &&
    !g.busy &&
    !g.closed &&
    g.ready &&
    (!g.seat || g.seat === state.turn)
  );
}
function paint(reset = false) {
  const g = game;
  const { moves, mode, room, seat } = g;
  const state = analyze(moves);
  const { turn, last } = state;
  const result = state.result || g.result || 0;
  const online = mode === "online";
  const names =
    mode === "local"
      ? ["Người chơi 1", "Người chơi 2"]
      : mode === "bot"
        ? ["Bạn", "Máy"]
        : seat === 1
          ? ["Bạn", g.ready ? "Đối thủ" : "Đang chờ…"]
          : ["Đối thủ", "Bạn"];
  $("title").textContent = online
    ? "Phòng " + room
    : mode === "bot"
      ? "Đấu với máy"
      : "Hai người";
  $("undo").hidden = online;
  $("undo").disabled = !moves.length || !!result;
  $("copy").hidden = !online;
  for (const n of [1, 2]) {
    const p = $("p" + n);
    p.lastElementChild.textContent = names[n - 1];
    p.classList.toggle(
      "active",
      g.ready && !g.closed && (result || turn) === n,
    );
  }
  paintBoard(state, allowed(g, state) && !result, reset);
  $("step").textContent = last ? "Nước " + moves.length : "Tâm bàn";
  $("locate").title = last
    ? "Về nước " + moves.length + " · " + last
    : "Về tâm bàn";
  $("locate").ariaLabel = $("locate").title;
  $("again").hidden = !result || !!g.closed;
  $("again").disabled = !!g.busy;
  $("again").textContent = "Kết quả";
  if (result && !g.checked && !g.busy && !g.closed) {
    g.checked = result;
    clearTimeout(resultTimer);
    resultTimer = setTimeout(() => showEnd(g, true), 680);
  }
  if (!result && g.checked) {
    g.checked = 0;
    clearEnd();
  }
  refreshResult(g);
  let status;
  if (g.closed) status = "Phòng đã đóng";
  else if (g.lost) status = "Đang kết nối lại…";
  else if (!g.ready) status = "Đang chờ bạn vào phòng…";
  else if (result)
    status = result === 3 ? "Hòa!" : names[result - 1] + " thắng!";
  else if (mode === "local") status = "Lượt của " + (turn === 1 ? "X" : "O");
  else if (turn === seat) status = "Đến lượt bạn";
  else status = online ? "Lượt đối thủ" : "Máy đang nghĩ…";
  if (
    online &&
    !g.closed &&
    result &&
    g.votes.length &&
    !g.votes.includes(seat)
  )
    status = "Có lời mời tái đấu";
  if ($("status").textContent !== status) $("status").textContent = status;
}
function start(g) {
  clearEnd();
  clearTimeout(botTimer);
  dialog.close();
  game = g;
  $("menu").hidden = true;
  $("match").hidden = false;
  paint(true);
  if (g.room) {
    store.set("seat:" + g.room, g.token);
    history.replaceState(null, "", "?room=" + g.room);
    watcher = watch(g, () => sync(g));
    if (!g.ready) invite();
  }
}
function offline(mode) {
  start({ mode, moves: [], seat: mode === "bot" ? 1 : 0, ready: true });
}
$("bot").onclick = () => offline("bot");
$("local").onclick = () => offline("local");
function move(i) {
  const g = game,
    state = analyze(g.moves);
  if (!allowed(g, state) || state.board.has(i)) return;
  beep(state.turn === 1 ? 710 : 510);
  if (g.room) {
    send(g, "move", i);
    return;
  }
  g.moves.push(i);
  paint();
  if (g.mode === "bot" && !analyze(g.moves).result) {
    botTimer = setTimeout(() => {
      if (g !== game) return;
      g.moves.push(bot(g.moves));
      beep(510);
      paint();
    }, 360);
  }
}
$("undo").onclick = () => {
  clearTimeout(botTimer);
  const m = game.moves;
  m.splice(-(game.mode === "bot" && m.length % 2 === 0 ? 2 : 1));
  paint();
};
$("again").onclick = () => {
  clearTimeout(resultTimer);
  showEnd(game, false);
};
function home() {
  clearEnd();
  clearTimeout(botTimer);
  watcher?.close();
  watcher = null;
  game = null;
  dialog.close();
  $("menu").hidden = false;
  $("match").hidden = true;
  history.replaceState(null, "", "/");
}
function back() {
  if (
    !game ||
    game.closed ||
    (!game.room && (!game.moves.length || analyze(game.moves).result))
  )
    return home();
  if (game.checked) {
    clearTimeout(resultTimer);
    showEnd(game, false);
    return;
  }
  popup(
    game.room ? "Rời phòng?" : "Dừng ván cờ?",
    `
  <div class="exit-panel">
   <i data-lucide="log-out"></i>
   <p>${game.room ? "Phòng sẽ đóng với cả hai người." : "Bạn sẽ mất ván đang chơi."}</p>
   <button class="primary" id="stay"><i data-lucide="play"></i>Tiếp tục chơi</button>
   <button id="exit" class="secondary"><i data-lucide="house"></i>Về trang chủ</button>
  </div>`,
  );
  icons();
  $("stay").onclick = () => dialog.close();
  $("stay").focus();
  $("exit").onclick = () => exitGame(game);
}
async function exitGame(g) {
  if (!g || g.leaving) return;
  g.leaving = true;
  stopMusic();
  if (g.room && !g.closed) {
    const action = $("exit") || $("return");
    if (action) action.disabled = true;
    try {
      await rpc("leave", g.token, g.room);
      if (game === g) watcher.notify();
    } catch (e) {
      if (game === g && e.message !== "NO_ROOM")
        toast("Không thể đóng phòng, phòng sẽ tự hết hạn.");
    }
  }
  if (game === g) home();
}
$("brand").onclick = $("back").onclick = back;
function onlineMenu(code = "") {
  popup(
    "Chơi online",
    '<button class="primary" id="new">Tạo phòng</button><div class="sep">hoặc</div><form id="join"><input id="code" aria-label="Mã phòng" placeholder="Nhập mã phòng" maxlength="6" minlength="6" required autocomplete="off" spellcheck="false"><button class="secondary">Vào phòng</button></form>',
  );
  $("code").value = code;
  $("code").oninput = (e) =>
    (e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""));
  $("new").onclick = () => enter();
  $("join").onsubmit = (e) => {
    e.preventDefault();
    enter($("code").value.toUpperCase());
  };
}
$("online").onclick = () => onlineMenu();
async function enter(room) {
  if (loading) return;
  if (!navigator.onLine) return toast("Bạn cần kết nối mạng để chơi online.");
  loading = true;
  const controls = [...dialog.querySelectorAll("button,input")];
  controls.forEach((el) => (el.disabled = true));
  const button = room ? $("join").querySelector("button") : $("new");
  const label = button.textContent;
  button.textContent = "Đang kết nối…";
  try {
    const token = (room && store.get("seat:" + room)) || crypto.randomUUID();
    const data = await rpc(room ? "join" : "create", token, room);
    start({ ...data, token, mode: "online" });
  } catch (e) {
    toast(
      {
        FULL_ROOM: "Phòng đã đủ hai người.",
        NO_ROOM: "Phòng không tồn tại hoặc đã đóng.",
      }[e.message] || "Không thể kết nối. Hãy thử lại.",
    );
  } finally {
    loading = false;
    controls.forEach((el) => (el.disabled = false));
    button.textContent = label;
  }
}
async function share() {
  try {
    await navigator.clipboard.writeText(location.href);
    if (dialog.open) $("share").textContent = "Đã sao chép!";
    else toast("Đã sao chép liên kết");
  } catch {
    toast("Mã phòng " + game.room);
  }
}
function invite() {
  popup(
    "Mời bạn chơi",
    '<p>Mã phòng</p><strong id="roomcode">' +
      game.room +
      '</strong><button class="primary" id="share">Sao chép liên kết</button><p>Đang chờ người chơi thứ hai…</p>',
  );
  $("share").onclick = share;
}
$("copy").onclick = () => (game.ready ? share() : invite());
function apply(g, data) {
  if (
    g !== game ||
    data.rev < g.rev ||
    g.closed ||
    (g.busy && data.rev === g.rev && !g.lost)
  )
    return;
  const changed = g.rev !== data.rev || g.lost;
  if (!g.ready && data.ready && $("roomcode")) dialog.close();
  if (data.moves.length > g.moves.length && !g.busy) beep(550);
  const newRound = g.round !== data.round;
  Object.assign(g, data, { lost: false });
  if (changed) paint(newRound);
}
function closed(g) {
  if (game !== g || g.closed) return;
  g.closed = true;
  watcher.close();
  if (!$("finish")) dialog.close();
  paint();
}
function disconnected(g, e) {
  if (game !== g) return;
  if (["NO_ROOM", "NO_SEAT"].includes(e.message)) {
    return closed(g);
  } else g.lost = true;
  paint();
}
async function sync(g) {
  if (game !== g || g.closed) return;
  if (g.syncing) {
    g.repeat = true;
    return;
  }
  g.syncing = true;
  try {
    const data = await rpc("sync", g.token, g.room);
    if (data.closed) closed(g);
    else apply(g, data);
  } catch (e) {
    disconnected(g, e);
  } finally {
    g.syncing = false;
    if (g.repeat) {
      g.repeat = false;
      sync(g);
    }
  }
}
async function send(g, action, cell) {
  if (g.busy || g.leaving) return;
  g.busy = true;
  const before = g.rev;
  if (action === "move") g.moves.push(cell);
  paint();
  try {
    const data = await rpc(action, g.token, g.room, g.rev, cell);
    if (game !== g) return;
    apply(g, data);
    watcher.notify();
  } catch (e) {
    if (game !== g) return;
    if (action === "move" && before === g.rev) g.moves.pop();
    disconnected(g, e);
    await sync(g);
  } finally {
    g.busy = false;
    if (game === g) paint();
  }
}
const room = new URLSearchParams(location.search).get("room")?.toUpperCase();
if (/^[A-Z2-9]{6}$/.test(room)) {
  onlineMenu(room);
  enter(room);
}
if (import.meta.env.PROD && "serviceWorker" in navigator)
  navigator.serviceWorker.register("/sw.js").catch(() => {});
