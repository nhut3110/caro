import "./style.css";
import "./themes.css";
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
  Check,
  ZoomIn,
  ZoomOut,
  ShieldCheck,
  Palette,
  Sparkles,
  Grid2x2,
  Trophy,
  CloudRain,
  Maximize2,
  Minimize2,
} from "lucide";
import {
  setupBoard,
  paintBoard,
  confirmPending,
  cancelPending,
  setZoom,
  initZoom,
  setSkins,
} from "./board.js";
import {
  THEMES,
  SKINS,
  SKIN_CATS,
  themeById,
  skinById,
  markHTML,
  mountSkinDefs,
} from "./cosmetics.js";
import { setAmbient, burstAt, playSkinSound, stopResultFX } from "./fx.js";
import { applyThemeDecor } from "./theme-decor.js";
import {
  prepareMusic,
  stopMusic,
  resultView,
  refreshResult,
} from "./results.js";
import { analyze } from "./game.js";
import { LEVELS, levelById, bestMove } from "./ai.js";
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
      Check,
      ZoomIn,
      ZoomOut,
      ShieldCheck,
      Palette,
      Sparkles,
      Grid2x2,
      Trophy,
      CloudRain,
      Maximize2,
      Minimize2,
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
  activeTheme = themeById(store.get("theme")).id,
  skinX = skinById(store.get("skinX")).id,
  skinO = skinById(store.get("skinO")).id,
  botLevel = levelById(store.get("botLevel")).id,
  botWorker = null,
  botReqId = 0,
  studioTab = "themes",
  skinCat = "all",
  skinTarget = "both",
  confirmMode =
    store.get("confirm") !== null
      ? store.get("confirm") === "1"
      : matchMedia("(pointer: coarse)").matches,
  timer,
  botTimer,
  game,
  watcher,
  loading = false;
mountSkinDefs();
function updatePlayerMarks() {
  const p1 = $("p1"),
    p2 = $("p2");
  if (!p1 || !p2) return;
  p1.firstElementChild.outerHTML = markHTML(1, skinX, false);
  p2.firstElementChild.outerHTML = markHTML(2, skinO, false);
}
function applyTheme(id) {
  const t = themeById(id);
  activeTheme = t.id;
  store.set("theme", t.id);
  if (t.id === "classic") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.dataset.theme = t.id;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta && t.metaColor) meta.setAttribute("content", t.metaColor);
  applyThemeDecor(t.id);
  setAmbient(t.ambient);
}
function isFullscreenActive() {
  return !!(
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.body.classList.contains("immersive")
  );
}
function fullscreenUI() {
  const active = isFullscreenActive();
  const icon = active ? "minimize-2" : "maximize-2";
  const label = active ? "Thoát toàn màn hình" : "Toàn màn hình";
  for (const id of ["fullscreen", "match-fullscreen"]) {
    const btn = $(id);
    if (!btn) continue;
    btn.innerHTML = `<i data-lucide="${icon}"></i>`;
    btn.ariaLabel = label;
    btn.title = label;
    btn.classList.toggle("on", active);
  }
  icons();
}
async function toggleFullscreen() {
  const docEl = document.documentElement;
  const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
  if (fsEl) {
    try {
      await (document.exitFullscreen?.() || document.webkitExitFullscreen?.());
    } catch {}
    document.body.classList.remove("immersive");
    fullscreenUI();
    return;
  }
  if (document.body.classList.contains("immersive")) {
    document.body.classList.remove("immersive");
    fullscreenUI();
    return;
  }
  const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
  if (req) {
    try {
      await req.call(docEl, { navigationUI: "hide" });
      fullscreenUI();
      return;
    } catch {}
  }
  // iOS Safari fallback: immersive full-viewport mode
  document.body.classList.add("immersive");
  fullscreenUI();
  toast("Chế độ tập trung · Thêm ra Màn hình chính để full 100%");
}
document.addEventListener("fullscreenchange", fullscreenUI);
document.addEventListener("webkitfullscreenchange", fullscreenUI);
$("fullscreen").onclick = $("match-fullscreen").onclick = toggleFullscreen;
fullscreenUI();

function revealView(el) {
  el.classList.remove("view-enter");
  void el.offsetWidth;
  el.classList.add("view-enter");
}
let closeTimer;
function closeDialog() {
  if (!dialog.open || dialog.classList.contains("closing")) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    dialog.close();
    return;
  }
  dialog.classList.add("closing");
  clearTimeout(closeTimer);
  closeTimer = setTimeout(() => {
    dialog.classList.remove("closing");
    if (dialog.open) dialog.close();
  }, 150);
}
function applySkins(xId, oId) {
  skinX = skinById(xId).id;
  skinO = skinById(oId).id;
  store.set("skinX", skinX);
  store.set("skinO", skinO);
  setSkins(skinX, skinO);
  updatePlayerMarks();
}
function ensureAudio() {
  if (muted) return null;
  try {
    audio ??= new AudioContext();
    prepareMusic(audio);
    if (audio.state === "suspended") audio.resume();
    return audio;
  } catch {
    return null;
  }
}
function confirmUI() {
  const btn = $("confirm-toggle");
  btn.classList.toggle("on", confirmMode);
  btn.setAttribute("aria-pressed", String(confirmMode));
  btn.title = confirmMode
    ? "Xác nhận 2 chạm: Đang bật (hạn chế bấm nhầm)"
    : "Xác nhận 2 chạm: Đang tắt (chạm 1 lần để đánh)";
  btn.ariaLabel = btn.title;
}
confirmUI();
$("confirm-toggle").onclick = () => {
  confirmMode = !confirmMode;
  store.set("confirm", confirmMode ? "1" : "0");
  if (!confirmMode) cancelPending();
  confirmUI();
  toast(
    confirmMode
      ? "Đã bật xác nhận 2 chạm để tránh bấm nhầm"
      : "Đã chuyển sang chạm 1 lần để đánh",
  );
};
function soundUI() {
  $("sound").innerHTML =
    '<i data-lucide="' + (muted ? "volume-x" : "volume-2") + '"></i>';
  $("sound").ariaLabel = muted ? "Bật âm thanh" : "Tắt âm thanh";
  icons();
}
soundUI();
function beep(freq = 630, owner = 1, skinId = "basic") {
  const ctx = ensureAudio();
  if (!ctx) return;
  if (skinId && skinId !== "basic") {
    playSkinSound(ctx, "move", owner, skinId);
    return;
  }
  try {
    const osc = ctx.createOscillator(),
      gain = ctx.createGain(),
      t = ctx.currentTime;
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.5, t + 0.09);
    gain.gain.setValueAtTime(0.095, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    osc.connect(gain).connect(ctx.destination);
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
  clearTimeout(closeTimer);
  dialog.classList.remove("closing");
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
    "<p>Hai bên lần lượt đặt một quân vào ô trống trên bàn cờ. X đi trước.</p><p>Ai có ít nhất 5 quân liền nhau theo hàng ngang, dọc hoặc chéo sẽ thắng, kể cả khi bị chặn hai đầu.</p><p>Kéo bàn cờ để di chuyển, chụm hai ngón hoặc nhấn nút +/- để thu phóng. Trên điện thoại, chạm lần 1 để ngắm ô, chạm lần 2 hoặc bấm <strong>Đánh ô này</strong> để xác nhận (có thể bật/tắt ở nút khiên phía trên).</p>",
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
      closeDialog();
  }
};
dialog.onclose = () => {
  stopResultFX();
  if (!game && location.search) history.replaceState(null, "", "/");
};
dialog.oncancel = (e) => {
  if (loading) e.preventDefault();
};
dialog.onsubmit = (e) => {
  if (loading) {
    e.preventDefault();
    return;
  }
  if (e.target?.getAttribute("method") === "dialog") {
    e.preventDefault();
    closeDialog();
  }
};
setupBoard(move, {
  shouldConfirm: () => confirmMode,
  onPendingChange: (cell) => {
    const active = !!cell;
    $("bar-normal").hidden = active;
    $("bar-confirm").hidden = !active;
  },
  onZoomChange: ({ canOut, canIn, index }) => {
    $("zoom-out").disabled = !canOut;
    $("zoom-in").disabled = !canIn;
    store.set("zoom", String(index));
  },
});
const savedZoom = store.get("zoom");
if (savedZoom !== null) initZoom(Number(savedZoom));
applyTheme(activeTheme);
applySkins(skinX, skinO);
$("confirm-move").onclick = confirmPending;
$("cancel-move").onclick = cancelPending;
$("zoom-out").onclick = () => setZoom(-1);
$("zoom-in").onclick = () => setZoom(1);

function openStudio(tab = studioTab) {
  studioTab = tab;
  const themeCards = THEMES.map((t) => {
    const [bg, cell, line, accent] = t.swatch;
    const selected = t.id === activeTheme ? " selected" : "";
    return `<button type="button" class="studio-card${selected}" data-theme-pick="${t.id}">
      <span class="studio-badge">${t.cat}</span>
      <div class="theme-preview" style="background:${bg}">
        <div class="theme-mini-board" style="border-color:${line};background:${cell}">
          ${Array.from(
            { length: 8 },
            (_, k) =>
              `<i style="border-color:${line}">${k === 2 ? `<b style="background:${accent}"></b>` : k === 5 ? `<b style="background:#f34e60"></b>` : ""}</i>`,
          ).join("")}
        </div>
      </div>
      <div class="studio-meta"><strong>${t.name}</strong><span>${t.tag}</span></div>
    </button>`;
  }).join("");

  const activeSkinForTarget =
    skinTarget === "x"
      ? skinX
      : skinTarget === "o"
        ? skinO
        : skinX === skinO
          ? skinX
          : "";
  const catPills = SKIN_CATS.map((c) => {
    const cnt =
      c.id === "all"
        ? SKINS.length
        : SKINS.filter((s) => s.cat === c.id).length;
    return `<button type="button" class="cat-chip${skinCat === c.id ? " active" : ""}" data-skin-cat="${c.id}">${c.label} <em>${cnt}</em></button>`;
  }).join("");
  const visibleSkins =
    skinCat === "all" ? SKINS : SKINS.filter((s) => s.cat === skinCat);
  const skinCards = visibleSkins
    .map((s) => {
      const selected = s.id === activeSkinForTarget ? " selected" : "";
      return `<button type="button" class="studio-card${selected}" data-skin-pick="${s.id}">
      <div class="skin-preview">
        ${markHTML(1, s.id, false)}
        ${markHTML(2, s.id, false)}
      </div>
      <div class="studio-meta"><strong>${s.name}</strong><span>${s.pair}</span></div>
    </button>`;
    })
    .join("");

  const previewSkin = skinTarget === "o" ? skinO : skinX;
  popup(
    "Giao diện & Skin",
    `<div class="studio">
      <div class="studio-tabs">
        <button type="button" class="studio-tab${tab === "themes" ? " active" : ""}" id="tab-themes"><i data-lucide="grid-2x2"></i>Bàn cờ</button>
        <button type="button" class="studio-tab${tab === "skins" ? " active" : ""}" id="tab-skins"><i data-lucide="sparkles"></i>Quân X · O (${SKINS.length})</button>
      </div>
      ${
        tab === "themes"
          ? `<div class="studio-grid">${themeCards}</div>`
          : `<div class="studio-equipped">
              <div class="equipped-pair">
                <span>Đang dùng</span>
                ${markHTML(1, skinX, false)}<b>vs</b>${markHTML(2, skinO, false)}
              </div>
              <div class="studio-target">
                <button type="button" class="studio-pill${skinTarget === "both" ? " active" : ""}" data-target="both">Cả cặp</button>
                <button type="button" class="studio-pill${skinTarget === "x" ? " active" : ""}" data-target="x">Quân 1</button>
                <button type="button" class="studio-pill${skinTarget === "o" ? " active" : ""}" data-target="o">Quân 2</button>
              </div>
            </div>
            <div class="cat-bar">${catPills}</div>
            <div class="studio-grid">${skinCards}</div>
            <div class="studio-demo">
              <button type="button" class="secondary" id="demo-win"><i data-lucide="trophy"></i>Thử Thắng</button>
              <button type="button" class="secondary" id="demo-lose"><i data-lucide="cloud-rain"></i>Thử Thua</button>
            </div>`
      }
    </div>`,
  );
  icons();
  $("tab-themes").onclick = () => openStudio("themes");
  $("tab-skins").onclick = () => openStudio("skins");

  dialog.querySelectorAll("[data-theme-pick]").forEach((btn) => {
    btn.onclick = () => {
      applyTheme(btn.dataset.themePick);
      openStudio("themes");
    };
  });

  dialog.querySelectorAll("[data-skin-cat]").forEach((btn) => {
    btn.onclick = () => {
      skinCat = btn.dataset.skinCat;
      openStudio("skins");
    };
  });

  dialog.querySelectorAll("[data-target]").forEach((btn) => {
    btn.onclick = () => {
      skinTarget = btn.dataset.target;
      openStudio("skins");
    };
  });

  dialog.querySelectorAll("[data-skin-pick]").forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.skinPick;
      if (skinTarget === "x") applySkins(id, skinO);
      else if (skinTarget === "o") applySkins(skinX, id);
      else applySkins(id, id);
      const r = btn.getBoundingClientRect();
      const side = skinTarget === "o" ? 2 : 1;
      burstAt(r.left + r.width / 2, r.top + r.height * 0.4, side, id, 1.15);
      beep(side === 1 ? 710 : 510, side, id);
      const scrollTop = dialog.scrollTop;
      openStudio("skins");
      dialog.scrollTop = scrollTop;
    };
  });

  const demoRun = (win) => {
    const side = skinTarget === "o" ? 2 : 1;
    const sId = previewSkin;
    resultView({
      g: { mode: "bot", moves: Array(11) },
      result: win ? side : side === 1 ? 2 : 1,
      win,
      popup,
      icons,
      play: () => {
        stopMusic();
        openStudio("skins");
      },
      leave: () => dialog.close(),
      music: !muted,
      skinId: sId,
      winnerSkin: sId,
      onLoseAudio: (id) => {
        const ctx = ensureAudio();
        if (ctx) playSkinSound(ctx, "lose", side, id);
      },
      demo: true,
    });
  };
  if ($("demo-win")) $("demo-win").onclick = () => demoRun(true);
  if ($("demo-lose")) $("demo-lose").onclick = () => demoRun(false);
}
$("customize").onclick = () => openStudio();
$("match-customize").onclick = () => openStudio();
let resultTimer;
let botBusy = false;
function cancelBot() {
  clearTimeout(botTimer);
  botReqId++;
  if (botBusy && botWorker) {
    botWorker.terminate();
    botWorker = null;
  }
  botBusy = false;
}
function computeBotMove(moves, level) {
  const id = ++botReqId;
  const started = performance.now();
  botBusy = true;
  return new Promise((resolve) => {
    const finish = (choice) => {
      if (id !== botReqId) return resolve(null);
      botBusy = false;
      const wait = Math.max(0, 260 - (performance.now() - started));
      if (wait > 10) {
        botTimer = setTimeout(
          () => resolve(id === botReqId ? choice : null),
          wait,
        );
      } else {
        resolve(choice);
      }
    };
    if (typeof Worker !== "undefined") {
      try {
        if (!botWorker) {
          botWorker = new Worker(new URL("./ai.worker.js", import.meta.url), {
            type: "module",
          });
        }
        const onMsg = (e) => {
          if (e.data?.id !== id) return;
          botWorker.removeEventListener("message", onMsg);
          botWorker.removeEventListener("error", onErr);
          finish(e.data.move);
        };
        const onErr = () => {
          botWorker?.removeEventListener("message", onMsg);
          botWorker?.removeEventListener("error", onErr);
          botWorker = null;
          finish(bestMove(moves, level));
        };
        botWorker.addEventListener("message", onMsg);
        botWorker.addEventListener("error", onErr);
        botWorker.postMessage({ id, moves, level });
        return;
      } catch {
        botWorker = null;
      }
    }
    botTimer = setTimeout(() => finish(bestMove(moves, level)), 260);
  });
}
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
  const mySide = g.seat || (g.checked === 2 ? 2 : 1);
  const winnerSkin = g.checked === 2 ? skinO : skinX;
  const activeSkin = win ? winnerSkin : mySide === 2 ? skinO : skinX;
  resultView({
    g,
    result: g.checked,
    win,
    popup,
    icons,
    play: () => {
      stopMusic();
      if (g.room) send(g, "again");
      else offline(g.mode, g.level);
    },
    leave: () => exitGame(g),
    music: first && !muted,
    skinId: activeSkin,
    winnerSkin,
    onLoseAudio: (id) => {
      const ctx = ensureAudio();
      if (ctx) playSkinSound(ctx, "lose", mySide, id);
    },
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
  const lvl = g.mode === "bot" ? levelById(g.level) : null;
  const names =
    mode === "local"
      ? ["Người chơi 1", "Người chơi 2"]
      : mode === "bot"
        ? ["Bạn", "Máy (" + lvl.name + ")"]
        : seat === 1
          ? ["Bạn", g.ready ? "Đối thủ" : "Đang chờ…"]
          : ["Đối thủ", "Bạn"];
  $("title").textContent = online
    ? "Phòng " + room
    : mode === "bot"
      ? "Máy · " + lvl.name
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
  else status = online
    ? "Lượt đối thủ"
    : g.level === "extreme"
      ? "Máy đang tính sâu…"
      : "Máy đang nghĩ…";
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
  cancelBot();
  dialog.close();
  game = g;
  $("menu").hidden = true;
  $("match").hidden = false;
  revealView($("match"));
  paint(true);
  if (g.room) {
    store.set("seat:" + g.room, g.token);
    history.replaceState(null, "", "?room=" + g.room);
    watcher = watch(g, () => sync(g));
    if (!g.ready) invite();
  }
}
function offline(mode, level = botLevel) {
  start({
    mode,
    level: mode === "bot" ? levelById(level).id : null,
    moves: [],
    seat: mode === "bot" ? 1 : 0,
    ready: true,
  });
}
function botMenu() {
  const cards = LEVELS.map(
    (l) => `<button type="button" class="level-card ${l.tone}${l.id === botLevel ? " selected" : ""}" data-bot-level="${l.id}">
      <span class="level-icon">${l.badge}</span>
      <span class="level-info"><strong>${l.name}</strong><span>${l.desc}</span></span>
      <i data-lucide="arrow-right"></i>
    </button>`,
  ).join("");
  popup("Chọn độ khó", `<div class="levels">${cards}</div>`);
  icons();
  dialog.querySelectorAll("[data-bot-level]").forEach((btn) => {
    btn.onclick = () => {
      botLevel = btn.dataset.botLevel;
      store.set("botLevel", botLevel);
      offline("bot", botLevel);
    };
  });
}
$("bot").onclick = botMenu;
$("local").onclick = () => offline("local");
function move(i) {
  const g = game,
    state = analyze(g.moves);
  if (!allowed(g, state) || state.board.has(i)) return;
  beep(state.turn === 1 ? 710 : 510, state.turn, state.turn === 1 ? skinX : skinO);
  if (g.room) {
    send(g, "move", i);
    return;
  }
  g.moves.push(i);
  paint();
  if (g.mode === "bot" && !analyze(g.moves).result) {
    computeBotMove([...g.moves], g.level).then((choice) => {
      if (!choice || g !== game || analyze(g.moves).result) return;
      g.moves.push(choice);
      beep(510, 2, skinO);
      paint();
    });
  }
}
$("undo").onclick = () => {
  cancelBot();
  const m = game.moves;
  m.splice(-(game.mode === "bot" && m.length % 2 === 0 ? 2 : 1));
  paint();
};
$("again").onclick = () => {
  clearTimeout(resultTimer);
  showEnd(game, false);
};
function home() {
  cancelPending();
  clearEnd();
  cancelBot();
  watcher?.close();
  watcher = null;
  game = null;
  dialog.close();
  $("menu").hidden = false;
  $("match").hidden = true;
  revealView($("menu"));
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
  if (data.moves.length > g.moves.length && !g.busy) {
    const mover = data.moves.length % 2 === 1 ? 1 : 2;
    beep(550, mover, mover === 1 ? skinX : skinO);
  }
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
