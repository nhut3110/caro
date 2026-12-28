import "./style.css";
import "./themes.css";
import QRCode from "qrcode";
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
  Palette,
  Sparkles,
  Grid2x2,
  Trophy,
  CloudRain,
  Maximize2,
  Minimize2,
  Settings,
  QrCode,
  Copy,
  Share2,
  SlidersHorizontal,
  Timer,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  SkipBack,
  SkipForward,
  Target,
  Lightbulb,
  Smile,
  RotateCcw,
} from "lucide";
import {
  setupBoard,
  paintBoard,
  confirmPending,
  cancelPending,
  setZoom,
  initZoom,
  setSkins,
  setBoardPrefs,
  setBoardLimit,
  setHintCell,
  setMoveNumbers,
} from "./board.js";
import {
  THEMES,
  SKINS,
  SKIN_CATS,
  themeById,
  skinById,
  markHTML,
  mountSkinDefs,
  preloadSkin,
  preloadTheme,
} from "./cosmetics.js";
import {
  setAmbient,
  setFXEnabled,
  burstAt,
  clearBoardFX,
  playSkinSound,
  stopResultFX,
} from "./fx.js";
import { applyThemeDecor } from "./theme-decor.js";
import {
  prepareMusic,
  stopMusic,
  resultView,
  refreshResult,
} from "./results.js";
import { analyze, bot as quickBot, isInBounds } from "./game.js";
import { LEVELS, levelById, bestMove } from "./ai.js";
import { rpc, watch, leaveKeepalive, preloadRealtime } from "./rooms.js";
import { PUZZLES, puzzleById } from "./puzzles.js";
import { loadStats, recordMatch, markPuzzleSolved, resetStats } from "./stats.js";
import {
  LANGS,
  initLang,
  getLang,
  setLang,
  t,
  themeLabel,
  skinLabel,
  skinCatLabel,
  levelLabel,
} from "./i18n.js";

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
      Palette,
      Sparkles,
      Grid2x2,
      Trophy,
      CloudRain,
      Maximize2,
      Minimize2,
      Settings,
      QrCode,
      Copy,
      Share2,
      SlidersHorizontal,
      Timer,
      ChevronDown,
      ChevronLeft,
      ChevronRight,
      SkipBack,
      SkipForward,
      Target,
      Lightbulb,
      Smile,
      RotateCcw,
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
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {}
  },
};

// Prune stale localStorage seat tokens from past online rooms (keep active URL room if any)
function pruneSeatTokens(keepRoom = "") {
  try {
    const seatKeys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith("seat:") && k !== "seat:" + keepRoom) {
        seatKeys.push(k);
      }
    }
    if (seatKeys.length > 4) {
      for (const k of seatKeys.slice(0, seatKeys.length - 4)) {
        localStorage.removeItem(k);
      }
    }
  } catch {}
}

initLang(store.get("lang"));

const VALID_TIMERS = [0, 15, 30, 45, 60];
const legacyMuted = store.get("mute") === "1";

let audio,
  sfxOn = store.get("sfx") !== null ? store.get("sfx") === "1" : !legacyMuted,
  musicOn =
    store.get("music") !== null ? store.get("music") === "1" : !legacyMuted,
  masterVol =
    store.get("vol") !== null
      ? Math.max(0, Math.min(100, Number(store.get("vol")) || 0))
      : 80,
  autoFollow = store.get("autofollow") !== "0",
  highlightLast = store.get("highlight") !== "0",
  showGridDots = store.get("gridDots") === "1",
  hapticsOn = store.get("haptics") !== "0",
  fxEnabled = store.get("fx") !== "0",
  defaultCellSize =
    store.get("cellSize") !== null
      ? Math.max(1, Math.min(3, Number(store.get("cellSize")) || 2))
      : 2,
  // User's persistent global defaults
  globalTheme = themeById(store.get("theme")).id,
  globalSkinX = skinById(store.get("skinX")).id,
  globalSkinO = skinById(store.get("skinO")).id,
  // Currently rendered theme & skins (may be overridden per room!)
  activeTheme = globalTheme,
  skinX = globalSkinX,
  skinO = globalSkinO,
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
  turnInterval = 0,
  turnKey = "",
  turnDeadline = 0,
  lastTickSec = -1,
  peerAwayTimer = 0,
  idleCleanupTimer = 0,
  lastEmoteAt = 0,
  replayIdx = -1,
  hintBusy = false,
  game,
  watcher,
  loading = false;

const EMOTES = [
  { emoji: "👏", key: "emNice" },
  { emoji: "🔥", key: "emFire" },
  { emoji: "😱", key: "emShock" },
  { emoji: "😂", key: "emLaugh" },
  { emoji: "🤔", key: "emThink" },
  { emoji: "🤝", key: "emGG" },
];

// Reusable draft for Room Setup dialogs
let roomDraft = {
  turnTime: 0,
  timeoutMode: "lose", // "lose" | "auto"
  boardLimit: 0, // 0 = infinite, 15 = classic 15x15
  seriesGoal: 1, // 1 = single, 3 = BO3, 5 = BO5
  blockTwoEnds: false,
  allowUndo: true,
  firstSide: "x", // "x" (human first) | "o" (bot first) | "random"
  theme: "", // "" = global default
  skinX: "", // "" = global default
  skinO: "",
  p1Name: "",
  p2Name: "",
  skinTarget: "both",
};

mountSkinDefs();

function volScale() {
  return masterVol / 100;
}

function haptic(pattern = 10) {
  if (!hapticsOn) return;
  try {
    navigator.vibrate?.(pattern);
  } catch {}
}

function updatePlayerMarks() {
  const p1 = $("p1"),
    p2 = $("p2");
  if (!p1 || !p2) return;
  p1.firstElementChild.outerHTML = markHTML(1, skinX, false);
  p2.firstElementChild.outerHTML = markHTML(2, skinO, false);
}

function renderTheme(id) {
  const th = themeById(id);
  activeTheme = th.id;
  preloadTheme(th.id);
  if (th.id === "classic")
    document.documentElement.removeAttribute("data-theme");
  else document.documentElement.dataset.theme = th.id;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta && th.metaColor) meta.setAttribute("content", th.metaColor);
  applyThemeDecor(th.id);
  setAmbient(th.ambient);
}

function applyTheme(id, persist = true) {
  const th = themeById(id);
  if (persist) {
    globalTheme = th.id;
    store.set("theme", th.id);
  }
  if (game?.prefs) game.prefs.theme = th.id;
  renderTheme(th.id);
}

function renderSkins(xId, oId) {
  skinX = skinById(xId).id;
  skinO = skinById(oId).id;
  preloadSkin(skinX);
  preloadSkin(skinO);
  setSkins(skinX, skinO);
  updatePlayerMarks();
}

function applySkins(xId, oId, persist = true) {
  const rx = skinById(xId).id;
  const ro = skinById(oId).id;
  if (persist) {
    globalSkinX = rx;
    globalSkinO = ro;
    store.set("skinX", rx);
    store.set("skinO", ro);
  }
  if (game?.prefs) {
    game.prefs.skinX = rx;
    game.prefs.skinO = ro;
  }
  renderSkins(rx, ro);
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
  const label = active ? t("navExitFullscreen") : t("navFullscreen");
  for (const id of ["fullscreen", "match-fullscreen"]) {
    const btn = $(id);
    if (!btn) continue;
    btn.innerHTML = `<i data-lucide="${icon}"></i>`;
    btn.ariaLabel = label;
    btn.title = label;
    btn.classList.toggle("on", active);
  }
  const setFsBtn = $("set-fullscreen");
  if (setFsBtn) {
    setFsBtn.textContent = active ? t("setFullscreenOn") : t("setFullscreenOff");
    setFsBtn.classList.toggle("on", active);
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
  document.body.classList.add("immersive");
  fullscreenUI();
  toast(t("focusToast"));
}

document.addEventListener("fullscreenchange", fullscreenUI);
document.addEventListener("webkitfullscreenchange", fullscreenUI);
$("fullscreen").onclick = $("match-fullscreen").onclick = toggleFullscreen;

function applyI18n() {
  document.documentElement.lang = getLang();
  document.title = t("docTitle");
  $("brand").ariaLabel = t("homeAria");
  $("customize").ariaLabel = $("customize").title = t("navThemeAria");
  $("customize").querySelector("span").textContent = t("navTheme");
  $("settings").ariaLabel = $("settings").title = t("navSettings");
  $("settings").querySelector("span").textContent = t("navSettings");
  $("how").ariaLabel = $("how").title = t("navHow");
  $("how").querySelector("span").textContent = t("navHow");
  $("hero-title").textContent = t("heroTitle");
  $("online").querySelector("strong").textContent = t("modeOnline");
  $("bot").querySelector("strong").textContent = t("modeBot");
  $("local").querySelector("strong").textContent = t("modeLocal");
  if ($("puzzles-btn")) {
    $("puzzles-btn").querySelector("span").textContent = t("navPuzzles");
    updatePuzzleBadge();
  }
  if ($("stats-btn")) {
    $("stats-btn").querySelector("span").textContent = t("navStats");
  }
  $("back").ariaLabel = t("backAria");
  $("match-customize").ariaLabel = $("match-customize").title =
    t("navThemeAria");
  $("match-settings").ariaLabel = $("match-settings").title = t("navSettings");
  if ($("hint")) $("hint").ariaLabel = $("hint").title = t("hintAria");
  if ($("emote-btn")) $("emote-btn").ariaLabel = $("emote-btn").title = t("emoteAria");
  $("undo").ariaLabel = $("undo").title = t("undo");
  $("copy").ariaLabel = $("copy").title = t("inviteBtnTitle");
  $("zoom-out").ariaLabel = $("zoom-out").title = t("zoomOut");
  $("zoom-in").ariaLabel = $("zoom-in").title = t("zoomIn");
  $("again").textContent = t("playAgain");
  $("cancel-move").ariaLabel = t("cancel");
  $("cancel-move").querySelector("span").textContent = t("cancel");
  $("confirm-move").querySelector("span").textContent = t("confirmCell");
  $("dialog-close").ariaLabel = t("closeAria");
  fullscreenUI();
  if (game) paint(false);
}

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

function ensureAudio(allowEvenIfSfxOff = false) {
  if ((!sfxOn && !allowEvenIfSfxOff) || masterVol <= 0) return null;
  try {
    audio ??= new AudioContext();
    prepareMusic(audio);
    if (audio.state === "suspended") audio.resume();
    return audio;
  } catch {
    return null;
  }
}

function beep(freq = 630, owner = 1, skinId = "basic") {
  if (!sfxOn || masterVol <= 0) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const vs = volScale();
  if (skinId && skinId !== "basic") {
    playSkinSound(ctx, "move", owner, skinId, vs);
    return;
  }
  try {
    const osc = ctx.createOscillator(),
      gain = ctx.createGain(),
      now = ctx.currentTime;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.5, now + 0.09);
    gain.gain.setValueAtTime(Math.max(0.0005, 0.095 * vs), now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(now + 0.15);
  } catch {}
}

function tickBeep(urgent = false) {
  if (!sfxOn || masterVol <= 0) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator(),
      gain = ctx.createGain(),
      now = ctx.currentTime;
    osc.type = "sine";
    osc.frequency.setValueAtTime(urgent ? 940 : 760, now);
    gain.gain.setValueAtTime(Math.max(0.0004, 0.035 * volScale()), now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(now + 0.065);
  } catch {}
}

function popup(title, body) {
  clearTimeout(closeTimer);
  dialog.classList.remove("closing");
  $("popup").innerHTML =
    "<h2>" + title + "</h2>" + body + '<p role="alert" id="error"></p>';
  if (!dialog.open) dialog.showModal();
}

function toast(message) {
  clearTimeout(timer);
  if (dialog.open && $("error")) {
    $("error").textContent = message;
    return;
  }
  $("toast").textContent = message;
  timer = setTimeout(() => ($("toast").textContent = ""), 2800);
}

$("how").onclick = () => popup(t("rulesTitle"), t("rulesHtml"));

// ---------- Comprehensive Game Settings Modal ----------
function openSettings() {
  const instantOn = !confirmMode;
  const langPills = LANGS.map(
    (l) =>
      `<button type="button" class="lang-chip${getLang() === l.id ? " active" : ""}" data-lang-pick="${l.id}">${l.label}</button>`,
  ).join("");
  const row = (id, title, desc, checked) => `
    <label class="set-row" for="${id}">
      <span class="set-text"><strong>${title}</strong><small>${desc}</small></span>
      <input type="checkbox" class="set-switch" id="${id}"${checked ? " checked" : ""}>
    </label>`;

  popup(
    t("settingsTitle"),
    `<div class="settings">
      <div class="set-group">
        <div class="set-heading">${t("setSecPlay")}</div>
        ${row("set-instant", t("setInstantTitle"), t("setInstantDesc"), instantOn)}
        ${row("set-autofollow", t("setAutoFollowTitle"), t("setAutoFollowDesc"), autoFollow)}
        ${row("set-highlight", t("setHighlightTitle"), t("setHighlightDesc"), highlightLast)}
        ${row("set-haptic", t("setHapticTitle"), t("setHapticDesc"), hapticsOn)}
      </div>

      <div class="set-group">
        <div class="set-heading">${t("setSecAudio")}</div>
        ${row("set-sfx", t("setSoundTitle"), t("setSoundDesc"), sfxOn)}
        ${row("set-music", t("setMusicTitle"), t("setMusicDesc"), musicOn)}
        <div class="set-row set-vol-row">
          <span class="set-text"><strong>${t("setVolumeTitle")}</strong></span>
          <div class="vol-ctrl">
            <input type="range" id="set-volume" min="0" max="100" step="5" value="${masterVol}" aria-label="${t("setVolumeTitle")}">
            <b id="set-vol-val">${masterVol}%</b>
          </div>
        </div>
      </div>

      <div class="set-group">
        <div class="set-heading">${t("setSecDisplay")}</div>
        ${row("set-dots", t("setDotsTitle"), t("setDotsDesc"), showGridDots)}
        ${row("set-fx", t("setFxTitle"), t("setFxDesc"), fxEnabled)}
        <div class="set-row">
          <span class="set-text"><strong>${t("setZoomTitle")}</strong></span>
          <div class="seg-group">
            <button type="button" class="seg-btn${defaultCellSize === 1 ? " active" : ""}" data-cell-size="1">${t("setZoomSm")}</button>
            <button type="button" class="seg-btn${defaultCellSize === 2 ? " active" : ""}" data-cell-size="2">${t("setZoomMd")}</button>
            <button type="button" class="seg-btn${defaultCellSize === 3 ? " active" : ""}" data-cell-size="3">${t("setZoomLg")}</button>
          </div>
        </div>
        <div class="set-row">
          <span class="set-text"><strong>${t("setFullscreenTitle")}</strong><small>${t("setFullscreenDesc")}</small></span>
          <button type="button" class="seg-btn${isFullscreenActive() ? " active on" : ""}" id="set-fullscreen">${isFullscreenActive() ? t("setFullscreenOn") : t("setFullscreenOff")}</button>
        </div>
      </div>

      <div class="set-group">
        <div class="set-heading">${t("setSecLang")}</div>
        <div class="lang-grid">${langPills}</div>
      </div>
    </div>`,
  );

  $("set-instant").onchange = (e) => {
    confirmMode = !e.target.checked;
    store.set("confirm", confirmMode ? "1" : "0");
    if (!confirmMode) cancelPending();
    haptic(8);
  };
  $("set-autofollow").onchange = (e) => {
    autoFollow = e.target.checked;
    store.set("autofollow", autoFollow ? "1" : "0");
    setBoardPrefs({ autoFollow });
  };
  $("set-highlight").onchange = (e) => {
    highlightLast = e.target.checked;
    store.set("highlight", highlightLast ? "1" : "0");
    setBoardPrefs({ highlightLast });
  };
  $("set-haptic").onchange = (e) => {
    hapticsOn = e.target.checked;
    store.set("haptics", hapticsOn ? "1" : "0");
    if (hapticsOn) haptic(14);
  };
  $("set-sfx").onchange = (e) => {
    sfxOn = e.target.checked;
    store.set("sfx", sfxOn ? "1" : "0");
    store.set("mute", !sfxOn && !musicOn ? "1" : "0");
    if (sfxOn) beep(710, 1, skinX);
  };
  $("set-music").onchange = (e) => {
    musicOn = e.target.checked;
    store.set("music", musicOn ? "1" : "0");
    store.set("mute", !sfxOn && !musicOn ? "1" : "0");
    if (!musicOn) stopMusic();
  };
  $("set-volume").oninput = (e) => {
    masterVol = Number(e.target.value);
    $("set-vol-val").textContent = masterVol + "%";
    store.set("vol", String(masterVol));
    if (masterVol === 0) stopMusic();
  };
  $("set-volume").onchange = () => {
    if (sfxOn && masterVol > 0) beep(710, 1, skinX);
  };
  $("set-dots").onchange = (e) => {
    showGridDots = e.target.checked;
    store.set("gridDots", showGridDots ? "1" : "0");
    setBoardPrefs({ showGridDots });
  };
  $("set-fx").onchange = (e) => {
    fxEnabled = e.target.checked;
    store.set("fx", fxEnabled ? "1" : "0");
    setFXEnabled(fxEnabled);
  };
  dialog.querySelectorAll("[data-cell-size]").forEach((btn) => {
    btn.onclick = () => {
      defaultCellSize = Number(btn.dataset.cellSize);
      store.set("cellSize", String(defaultCellSize));
      store.set("zoom", String(defaultCellSize));
      setBoardPrefs({ defaultZoom: defaultCellSize });
      dialog
        .querySelectorAll("[data-cell-size]")
        .forEach((b) =>
          b.classList.toggle(
            "active",
            Number(b.dataset.cellSize) === defaultCellSize,
          ),
        );
    };
  });
  $("set-fullscreen").onclick = toggleFullscreen;
  dialog.querySelectorAll("[data-lang-pick]").forEach((btn) => {
    btn.onclick = () => {
      const nextLang = btn.dataset.langPick;
      setLang(nextLang);
      store.set("lang", nextLang);
      applyI18n();
      const scrollTop = dialog.scrollTop;
      openSettings();
      dialog.scrollTop = scrollTop;
    };
  });
}

$("settings").onclick = $("match-settings").onclick = openSettings;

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
else initZoom(defaultCellSize);

setFXEnabled(fxEnabled);
setBoardPrefs({ autoFollow, highlightLast, showGridDots });
renderTheme(globalTheme);
renderSkins(globalSkinX, globalSkinO);
applyI18n();

$("confirm-move").onclick = confirmPending;
$("cancel-move").onclick = cancelPending;
$("zoom-out").onclick = () => setZoom(-1);
$("zoom-in").onclick = () => setZoom(1);

// ---------- Theme & Skin Studio ----------
function openStudio(tab = studioTab) {
  studioTab = tab;
  const themeCards = THEMES.map((th) => {
    const [bg, cell, line, accent] = th.swatch;
    const lbl = themeLabel(th);
    const selected = th.id === activeTheme ? " selected" : "";
    return `<button type="button" class="studio-card${selected}" data-theme-pick="${th.id}">
      <span class="studio-badge">${lbl.cat}</span>
      <div class="theme-preview" style="background:${bg} url('${th.bg}') center/cover no-repeat">
        <div class="theme-mini-board" style="border-color:${line};background:${cell} url('${th.board}') center/cover no-repeat">
          ${Array.from(
            { length: 8 },
            (_, k) =>
              `<i style="border-color:${line}88">${k === 2 ? `<b style="background:${accent}"></b>` : k === 5 ? `<b style="background:#f34e60"></b>` : ""}</i>`,
          ).join("")}
        </div>
      </div>
      <div class="studio-meta"><strong>${lbl.name}</strong><span>${lbl.tag}</span></div>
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
    return `<button type="button" class="cat-chip${skinCat === c.id ? " active" : ""}" data-skin-cat="${c.id}">${skinCatLabel(c)} <em>${cnt}</em></button>`;
  }).join("");
  const visibleSkins =
    skinCat === "all" ? SKINS : SKINS.filter((s) => s.cat === skinCat);
  const skinCards = visibleSkins
    .map((s) => {
      const lbl = skinLabel(s);
      const selected = s.id === activeSkinForTarget ? " selected" : "";
      return `<button type="button" class="studio-card${selected}" data-skin-pick="${s.id}">
      <div class="skin-preview">
        ${markHTML(1, s.id, false)}
        ${markHTML(2, s.id, false)}
      </div>
      <div class="studio-meta"><strong>${lbl.name}</strong><span>${lbl.pair}</span></div>
    </button>`;
    })
    .join("");

  const previewSkin = skinTarget === "o" ? skinO : skinX;
  popup(
    t("studioTitle"),
    `<div class="studio">
      <div class="studio-tabs">
        <button type="button" class="studio-tab${tab === "themes" ? " active" : ""}" id="tab-themes"><i data-lucide="grid-2x2"></i>${t("tabThemes")}</button>
        <button type="button" class="studio-tab${tab === "skins" ? " active" : ""}" id="tab-skins"><i data-lucide="sparkles"></i>${t("tabSkins", { n: SKINS.length })}</button>
      </div>
      ${
        tab === "themes"
          ? `<div class="studio-grid">${themeCards}</div>`
          : `<div class="studio-equipped">
              <div class="equipped-pair">
                <span>${t("equippedLabel")}</span>
                ${markHTML(1, skinX, false)}<b>vs</b>${markHTML(2, skinO, false)}
              </div>
              <div class="studio-target">
                <button type="button" class="studio-pill${skinTarget === "both" ? " active" : ""}" data-target="both">${t("targetBoth")}</button>
                <button type="button" class="studio-pill${skinTarget === "x" ? " active" : ""}" data-target="x">${t("targetX")}</button>
                <button type="button" class="studio-pill${skinTarget === "o" ? " active" : ""}" data-target="o">${t("targetO")}</button>
              </div>
            </div>
            <div class="cat-bar">${catPills}</div>
            <div class="studio-grid">${skinCards}</div>
            <div class="studio-demo">
              <button type="button" class="secondary" id="demo-win"><i data-lucide="trophy"></i>${t("demoWin")}</button>
              <button type="button" class="secondary" id="demo-lose"><i data-lucide="cloud-rain"></i>${t("demoLose")}</button>
            </div>`
      }
    </div>`,
  );
  icons();
  $("tab-themes").onclick = () => openStudio("themes");
  $("tab-skins").onclick = () => openStudio("skins");

  dialog.querySelectorAll("[data-theme-pick]").forEach((btn) => {
    btn.onclick = () => {
      // Mid-match changes apply to the room; Home menu changes persist globally
      applyTheme(btn.dataset.themePick, !game);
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
      if (skinTarget === "x") applySkins(id, skinO, !game);
      else if (skinTarget === "o") applySkins(skinX, id, !game);
      else applySkins(id, id, !game);
      const r = btn.getBoundingClientRect();
      const side = skinTarget === "o" ? 2 : 1;
      burstAt(r.left + r.width / 2, r.top + r.height * 0.4, side, id, 1.15);
      beep(side === 1 ? 710 : 510, side, id);
      haptic(10);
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
      music: musicOn && masterVol > 0,
      volume: volScale(),
      skinId: sId,
      winnerSkin: sId,
      onLoseAudio: (id) => {
        const ctx = ensureAudio(true);
        if (ctx && sfxOn) playSkinSound(ctx, "lose", side, id, volScale());
      },
      demo: true,
    });
  };
  if ($("demo-win")) $("demo-win").onclick = () => demoRun(true);
  if ($("demo-lose")) $("demo-lose").onclick = () => demoRun(false);
}
$("customize").onclick = () => openStudio();
$("match-customize").onclick = () => openStudio();

function updatePuzzleBadge() {
  const el = $("puzzle-progress");
  if (!el) return;
  const s = loadStats();
  el.textContent = `${s.puzzles.length}/${PUZZLES.length}`;
}

function openPuzzles() {
  const st = loadStats();
  const solved = new Set(st.puzzles);
  const lang = getLang();
  const tiers = [
    { id: "basic", label: t("puzzleTierBasic"), icon: "🌱" },
    { id: "tactic", label: t("puzzleTierTactic"), icon: "⚡" },
    { id: "master", label: t("puzzleTierMaster"), icon: "👑" },
  ];
  const groups = tiers
    .map((tr) => {
      const items = PUZZLES.filter((p) => p.tier === tr.id)
        .map((p) => {
          const done = solved.has(p.id);
          const title = p.title[lang] || p.title.vi;
          const desc = p.desc[lang] || p.desc.vi;
          return `<button type="button" class="pz-card${done ? " solved" : ""}" data-pz="${p.id}">
            <span class="pz-num">${done ? "✓" : p.id}</span>
            <span class="pz-info"><strong>${title}</strong><small>${desc}</small></span>
            <em class="pz-badge">${t("puzzleGoalBadge", { n: p.maxMoves })}</em>
          </button>`;
        })
        .join("");
      return `<div class="pz-group">
        <div class="pz-head">${tr.icon} ${tr.label}</div>
        <div class="pz-list">${items}</div>
      </div>`;
    })
    .join("");
  const pct = Math.round((solved.size / PUZZLES.length) * 100);
  popup(
    t("puzzlesTitle"),
    `<div class="puzzles-modal">
      <div class="pz-bar-wrap">
        <div class="pz-bar-top"><span>${t("statsPuzzles")}</span><strong>${solved.size} / ${PUZZLES.length}</strong></div>
        <div class="pz-bar"><i style="width:${pct}%"></i></div>
      </div>
      <p class="pz-sub">${t("puzzlesSub")}</p>
      ${groups}
    </div>`,
  );
  dialog.querySelectorAll("[data-pz]").forEach((btn) => {
    btn.onclick = () => startPuzzle(Number(btn.dataset.pz));
  });
}

function startPuzzle(id) {
  const pz = puzzleById(id);
  start({
    mode: "puzzle",
    puzzle: pz,
    baseMoves: pz.moves.length,
    moves: [...pz.moves],
    seat: 1,
    ready: true,
    prefs: { allowUndo: true, boardLimit: 15 },
  });
}

function openStats() {
  const s = loadStats();
  const wr = s.played ? Math.round((s.wins / s.played) * 100) : 0;
  const aiBadges = LEVELS.map((lv) => {
    const cnt = s.botCleared[lv.id] || 0;
    const lbl = levelLabel(lv);
    return `<div class="st-badge${cnt > 0 ? " unlocked" : ""}">
      <span class="st-icon">${lv.badge}</span>
      <strong>${lbl.name}</strong>
      <em>${cnt > 0 ? `${cnt} ✓` : "—"}</em>
    </div>`;
  }).join("");
  popup(
    t("statsTitle"),
    `<div class="stats-modal">
      <div class="st-grid">
        <div class="st-kpi"><strong>${s.played}</strong><span>${t("statPlayed")}</span></div>
        <div class="st-kpi"><strong>${wr}%</strong><span>${t("statWinRate")}</span></div>
        <div class="st-kpi"><strong>🔥 ${s.bestStreak}</strong><span>${t("statBestStreak")}</span></div>
        <div class="st-kpi"><strong>${s.onlineWins}</strong><span>${t("statOnlineWins")}</span></div>
      </div>
      <div class="set-group">
        <div class="set-heading">${t("statsAiBadges")}</div>
        <div class="st-badges">${aiBadges}</div>
      </div>
      <div class="set-group">
        <div class="set-heading">${t("statsPuzzles")}</div>
        <div class="pz-bar-wrap">
          <div class="pz-bar-top"><span>${t("puzzlesTitle")}</span><strong>${s.puzzles.length} / ${PUZZLES.length}</strong></div>
          <div class="pz-bar"><i style="width:${Math.round((s.puzzles.length / PUZZLES.length) * 100)}%"></i></div>
        </div>
      </div>
      <button type="button" class="secondary st-reset" id="st-reset"><i data-lucide="rotate-ccw"></i>${t("statsReset")}</button>
    </div>`,
  );
  icons();
  $("st-reset").onclick = () => {
    resetStats();
    updatePuzzleBadge();
    toast(t("statsResetDone"));
    openStats();
  };
}

if ($("puzzles-btn")) $("puzzles-btn").onclick = openPuzzles;
if ($("stats-btn")) $("stats-btn").onclick = openStats;

// ---------- Deep Room Setup Builder (Bot, Local 2P, Online) ----------
function roomSummaryChips(draft) {
  const parts = [];
  if (draft.boardLimit === 15) parts.push(t("badgeSize15"));
  if (draft.seriesGoal > 1) parts.push(t("badgeBO", { n: draft.seriesGoal }));
  if (draft.turnTime > 0) parts.push("⏱ " + draft.turnTime + "s");
  if (draft.blockTwoEnds) parts.push(t("badgeBlockTwo"));
  if (draft.theme) parts.push(themeLabel(themeById(draft.theme)).name);
  if (draft.skinX || draft.skinO) {
    const sx = draft.skinX ? skinLabel(skinById(draft.skinX)).name : t("optUseDefault");
    parts.push(sx);
  }
  return parts.length ? parts.join(" · ") : t("optUseDefault");
}

function renderRoomConfigHTML(mode, draft, collapsed = false, standalone = false) {
  const timerPills = VALID_TIMERS.map((sec) => {
    const lbl = sec === 0 ? "∞" : sec + "s";
    return `<button type="button" class="rc-pill${draft.turnTime === sec ? " active" : ""}" data-rc-timer="${sec}">${lbl}</button>`;
  }).join("");

  const themeSwatches = [
    `<button type="button" class="rc-chip${!draft.theme ? " active" : ""}" data-rc-theme="">${t("optUseDefault")}</button>`,
    ...THEMES.map((th) => {
      const lbl = themeLabel(th);
      return `<button type="button" class="rc-chip${draft.theme === th.id ? " active" : ""}" data-rc-theme="${th.id}"><i class="rc-dot" style="background:${th.swatch[0]} url('${th.bg}') center/cover;border-color:${th.swatch[3]}"></i>${lbl.name}</button>`;
    }),
  ].join("");

  const activeRoomSkin =
    draft.skinTarget === "x"
      ? draft.skinX
      : draft.skinTarget === "o"
        ? draft.skinO
        : draft.skinX === draft.skinO
          ? draft.skinX
          : "";

  const skinSwatches = [
    `<button type="button" class="rc-skin-chip rc-skin-default${!activeRoomSkin ? " active" : ""}" data-rc-skin=""><span>${t("optUseDefault")}</span></button>`,
    ...SKINS.map((s) => {
      const lbl = skinLabel(s);
      return `<button type="button" class="rc-skin-chip${activeRoomSkin === s.id ? " active" : ""}" data-rc-skin="${s.id}" title="${lbl.name}">
        <span class="rc-skin-icons">${markHTML(1, s.id, false)}${markHTML(2, s.id, false)}</span>
        <small>${lbl.name}</small>
      </button>`;
    }),
  ].join("");

  const playerSection =
    mode === "bot"
      ? `<div class="rc-card">
          <div class="rc-card-head">${t("rcSecPlayers")}</div>
          <div class="rc-field">
            <span class="rc-label">${t("optFirstSide")}</span>
            <div class="rc-pills">
              <button type="button" class="rc-pill${draft.firstSide === "x" ? " active" : ""}" data-rc-first="x">${t("optFirstHuman")}</button>
              <button type="button" class="rc-pill${draft.firstSide === "o" ? " active" : ""}" data-rc-first="o">${t("optFirstBot")}</button>
              <button type="button" class="rc-pill${draft.firstSide === "random" ? " active" : ""}" data-rc-first="random">${t("optFirstRandom")}</button>
            </div>
          </div>
        </div>`
      : mode === "local"
        ? `<div class="rc-card">
            <div class="rc-card-head">${t("rcSecPlayers")}</div>
            <div class="rc-names">
              <div class="rc-name-field">
                <i class="rc-mark-dot x-dot">X</i>
                <input type="text" id="rc-p1" class="rc-input" maxlength="18" placeholder="${t("player1")}" value="${draft.p1Name.replaceAll('"', "&quot;")}">
              </div>
              <div class="rc-name-field">
                <i class="rc-mark-dot o-dot">O</i>
                <input type="text" id="rc-p2" class="rc-input" maxlength="18" placeholder="${t("player2")}" value="${draft.p2Name.replaceAll('"', "&quot;")}">
              </div>
            </div>
          </div>`
        : "";

  const rulesSection = `
    <div class="rc-card">
      <div class="rc-card-head">${t("rcSecRules")}</div>
      <div class="rc-field">
        <span class="rc-label"><i data-lucide="grid-2x2"></i>${t("optBoardSize")}</span>
        <div class="rc-pills">
          <button type="button" class="rc-pill${!draft.boardLimit ? " active" : ""}" data-rc-size="0">${t("optSizeInf")}</button>
          <button type="button" class="rc-pill${draft.boardLimit === 15 ? " active" : ""}" data-rc-size="15">${t("optSize15")}</button>
        </div>
      </div>
      <div class="rc-field rc-divider-top">
        <span class="rc-label"><i data-lucide="trophy"></i>${t("optSeries")}</span>
        <div class="rc-pills">
          <button type="button" class="rc-pill${draft.seriesGoal === 1 ? " active" : ""}" data-rc-series="1">${t("optSeries1")}</button>
          <button type="button" class="rc-pill${draft.seriesGoal === 3 ? " active" : ""}" data-rc-series="3">${t("optSeries3")}</button>
          <button type="button" class="rc-pill${draft.seriesGoal === 5 ? " active" : ""}" data-rc-series="5">${t("optSeries5")}</button>
        </div>
      </div>
      <div class="rc-field rc-divider-top">
        <span class="rc-label"><i data-lucide="timer"></i>${t("optTurnTime")}</span>
        <div class="rc-pills">${timerPills}</div>
      </div>
      ${
        mode === "online"
          ? `<p class="rc-hint" id="rc-timeout-wrap"${draft.turnTime > 0 ? "" : " hidden"}>${t("onlineAutoHint")}</p>`
          : `<div class="rc-field rc-divider-top" id="rc-timeout-wrap"${draft.turnTime > 0 ? "" : " hidden"}>
              <span class="rc-label">${t("optTimeoutMode")}</span>
              <div class="rc-pills">
                <button type="button" class="rc-pill${draft.timeoutMode === "lose" ? " active" : ""}" data-rc-timeout="lose">${t("optTimeoutLose")}</button>
                <button type="button" class="rc-pill${draft.timeoutMode === "auto" ? " active" : ""}" data-rc-timeout="auto">${t("optTimeoutAuto")}</button>
              </div>
            </div>`
      }
      <div class="rc-toggles">
        <label class="rc-toggle" for="rc-block2">
          <span class="set-text"><strong>${t("optBlockTwoTitle")}</strong><small>${t("optBlockTwoDesc")}</small></span>
          <input type="checkbox" class="set-switch" id="rc-block2"${draft.blockTwoEnds ? " checked" : ""}>
        </label>
        ${
          mode !== "online"
            ? `<label class="rc-toggle" for="rc-undo">
                <span class="set-text"><strong>${t("optAllowUndoTitle")}</strong><small>${t("optAllowUndoDesc")}</small></span>
                <input type="checkbox" class="set-switch" id="rc-undo"${draft.allowUndo ? " checked" : ""}>
              </label>`
            : ""
        }
      </div>
    </div>`;

  const lookSection = `
    <div class="rc-card">
      <div class="rc-card-head">${t("rcSecLook")}</div>
      <div class="rc-field">
        <span class="rc-label"><i data-lucide="palette"></i>${t("optRoomTheme")}</span>
        <div class="rc-scroll-wrap"><div class="rc-scroll">${themeSwatches}</div></div>
      </div>
      <div class="rc-field rc-divider-top">
        <div class="rc-label-row">
          <span class="rc-label"><i data-lucide="sparkles"></i>${t("optRoomSkin")}</span>
          <div class="rc-mini-seg">
            <button type="button" class="rc-mseg${draft.skinTarget === "both" ? " active" : ""}" data-rc-starget="both">${t("targetBoth")}</button>
            <button type="button" class="rc-mseg${draft.skinTarget === "x" ? " active" : ""}" data-rc-starget="x">${t("targetX")}</button>
            <button type="button" class="rc-mseg${draft.skinTarget === "o" ? " active" : ""}" data-rc-starget="o">${t("targetO")}</button>
          </div>
        </div>
        <div class="rc-scroll-wrap"><div class="rc-scroll rc-skin-scroll">${skinSwatches}</div></div>
      </div>
    </div>`;

  const sections = `<div class="rc-sections">${playerSection}${rulesSection}${lookSection}</div>`;
  if (standalone) return sections;

  return `<details class="room-config" id="room-config"${collapsed ? "" : " open"}>
    <summary>
      <span class="rc-sum-left"><i data-lucide="sliders-horizontal"></i><strong>${t("roomOptionsBtn")}</strong></span>
      <span class="rc-sum-right"><em id="rc-summary">${roomSummaryChips(draft)}</em><i data-lucide="chevron-down" class="rc-chev"></i></span>
    </summary>
    <div class="rc-body">${sections}</div>
  </details>`;
}

function bindRoomConfig(draft, rerender) {
  const updateSummary = () => {
    const el = $("rc-summary");
    if (el) el.textContent = roomSummaryChips(draft);
  };
  if ($("rc-p1")) $("rc-p1").oninput = (e) => (draft.p1Name = e.target.value);
  if ($("rc-p2")) $("rc-p2").oninput = (e) => (draft.p2Name = e.target.value);

  dialog.querySelectorAll("[data-rc-first]").forEach((btn) => {
    btn.onclick = () => {
      draft.firstSide = btn.dataset.rcFirst;
      dialog
        .querySelectorAll("[data-rc-first]")
        .forEach((b) => b.classList.toggle("active", b === btn));
    };
  });
  dialog.querySelectorAll("[data-rc-size]").forEach((btn) => {
    btn.onclick = () => {
      draft.boardLimit = Number(btn.dataset.rcSize) === 15 ? 15 : 0;
      dialog
        .querySelectorAll("[data-rc-size]")
        .forEach((b) => b.classList.toggle("active", b === btn));
      updateSummary();
    };
  });
  dialog.querySelectorAll("[data-rc-series]").forEach((btn) => {
    btn.onclick = () => {
      const n = Number(btn.dataset.rcSeries);
      draft.seriesGoal = n === 3 || n === 5 ? n : 1;
      dialog
        .querySelectorAll("[data-rc-series]")
        .forEach((b) => b.classList.toggle("active", b === btn));
      updateSummary();
    };
  });
  dialog.querySelectorAll("[data-rc-timer]").forEach((btn) => {
    btn.onclick = () => {
      draft.turnTime = Number(btn.dataset.rcTimer);
      dialog
        .querySelectorAll("[data-rc-timer]")
        .forEach((b) => b.classList.toggle("active", b === btn));
      const wrap = $("rc-timeout-wrap");
      if (wrap) wrap.hidden = draft.turnTime <= 0;
      updateSummary();
    };
  });
  dialog.querySelectorAll("[data-rc-timeout]").forEach((btn) => {
    btn.onclick = () => {
      draft.timeoutMode = btn.dataset.rcTimeout;
      dialog
        .querySelectorAll("[data-rc-timeout]")
        .forEach((b) => b.classList.toggle("active", b === btn));
    };
  });
  if ($("rc-block2")) {
    $("rc-block2").onchange = (e) => {
      draft.blockTwoEnds = e.target.checked;
      updateSummary();
    };
  }
  if ($("rc-undo")) {
    $("rc-undo").onchange = (e) => {
      draft.allowUndo = e.target.checked;
    };
  }
  dialog.querySelectorAll("[data-rc-theme]").forEach((btn) => {
    btn.onclick = () => {
      draft.theme = btn.dataset.rcTheme;
      dialog
        .querySelectorAll("[data-rc-theme]")
        .forEach((b) => b.classList.toggle("active", b === btn));
      updateSummary();
    };
  });
  dialog.querySelectorAll("[data-rc-starget]").forEach((btn) => {
    btn.onclick = () => {
      draft.skinTarget = btn.dataset.rcStarget;
      const scroll = dialog.scrollTop;
      const wasOpen = $("room-config")?.open ?? true;
      rerender(wasOpen);
      dialog.scrollTop = scroll;
    };
  });
  dialog.querySelectorAll("[data-rc-skin]").forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.rcSkin;
      if (draft.skinTarget === "x") draft.skinX = id;
      else if (draft.skinTarget === "o") draft.skinO = id;
      else {
        draft.skinX = id;
        draft.skinO = id;
      }
      dialog
        .querySelectorAll("[data-rc-skin]")
        .forEach((b) => b.classList.toggle("active", b === btn));
      updateSummary();
    };
  });
}

function buildPrefsFromDraft(draft) {
  return {
    turnTime: VALID_TIMERS.includes(draft.turnTime) ? draft.turnTime : 0,
    timeoutMode: draft.timeoutMode === "auto" ? "auto" : "lose",
    boardLimit: draft.boardLimit === 15 ? 15 : 0,
    seriesGoal: draft.seriesGoal === 3 || draft.seriesGoal === 5 ? draft.seriesGoal : 1,
    blockTwoEnds: !!draft.blockTwoEnds,
    allowUndo: draft.allowUndo !== false,
    firstSide: draft.firstSide || "x",
    theme: draft.theme || "",
    skinX: draft.skinX || "",
    skinO: draft.skinO || "",
    p1Name: draft.p1Name?.trim() || "",
    p2Name: draft.p2Name?.trim() || "",
  };
}

// ---------- Turn Timer Engine ----------
function stopTurnTimer() {
  clearInterval(turnInterval);
  turnInterval = 0;
  turnKey = "";
  lastTickSec = -1;
  $("t1").hidden = true;
  $("t2").hidden = true;
  $("turn-progress").hidden = true;
}

function updateTurnTimerUI(g, state) {
  const sec = g?.prefs?.turnTime || 0;
  if (!sec || !g.ready || g.closed || g.lost || g.timeoutWinner || state.result) {
    stopTurnTimer();
    return;
  }
  const keyNow = `${g.round || 0}:${g.moves.length}`;
  if (turnKey !== keyNow) {
    turnKey = keyNow;
    turnDeadline = performance.now() + sec * 1000;
    lastTickSec = sec;
  }
  const renderClock = () => {
    if (!game || game !== g) return stopTurnTimer();
    const curState = analyze(g.moves, {
      blockTwoEnds: !!g.prefs?.blockTwoEnds,
    });
    if (
      !g.ready ||
      g.closed ||
      g.lost ||
      g.timeoutWinner ||
      curState.result
    ) {
      return stopTurnTimer();
    }
    const leftMs = Math.max(0, turnDeadline - performance.now());
    const leftSec = Math.ceil(leftMs / 1000);
    const frac = Math.max(0, Math.min(1, leftMs / (sec * 1000)));
    const active = curState.turn;
    const tActive = $(active === 1 ? "t1" : "t2");
    const tIdle = $(active === 1 ? "t2" : "t1");
    tIdle.hidden = true;
    tActive.hidden = false;
    tActive.textContent = leftSec + "s";
    tActive.classList.toggle("warn", leftSec <= 8 && leftSec > 5);
    tActive.classList.toggle("danger", leftSec <= 5);

    const bar = $("turn-progress");
    bar.hidden = false;
    const fill = bar.firstElementChild;
    fill.style.transform = `scaleX(${frac})`;
    bar.classList.toggle("warn", leftSec <= 8 && leftSec > 5);
    bar.classList.toggle("danger", leftSec <= 5);

    if (leftSec <= 5 && leftSec > 0 && leftSec !== lastTickSec) {
      lastTickSec = leftSec;
      tickBeep(leftSec <= 2);
    }

    if (leftMs <= 0) {
      stopTurnTimer();
      handleTurnTimeout(g, curState);
    }
  };
  renderClock();
  if (!turnInterval) {
    turnInterval = setInterval(renderClock, 100);
  }
}

function handleTurnTimeout(g, state) {
  if (game !== g || g.closed || state.result || g.timeoutWinner) return;
  // Online rooms always use server-authoritative auto-move on timeout so DB & rematch stay 100% synced.
  const mode = g.room ? "auto" : g.prefs?.timeoutMode || "lose";
  if (mode === "auto") {
    if (allowed(g, state)) {
      const autoCell = quickBot(g.moves, { boardLimit: g.prefs?.boardLimit || 0 });
      if (autoCell) {
        toast(t("autoMoveToast"));
        move(autoCell);
      }
    }
    return;
  }
  // Lose immediately on timeout (Bot & Local modes)
  cancelBot();
  cancelPending();
  g.timeoutWinner = state.turn === 1 ? 2 : 1;
  g.timedOut = true;
  paint();
}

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
function computeBotMove(moves, level, opts = {}) {
  const id = ++botReqId;
  const started = performance.now();
  botBusy = true;
  return new Promise((resolve) => {
    const finish = (choice) => {
      if (id !== botReqId) return resolve(null);
      botBusy = false;
      const wait = Math.max(0, 220 - (performance.now() - started));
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
          finish(bestMove(moves, level, opts));
        };
        botWorker.addEventListener("message", onMsg);
        botWorker.addEventListener("error", onErr);
        botWorker.postMessage({ id, moves, level, opts });
        return;
      } catch {
        botWorker = null;
      }
    }
    botTimer = setTimeout(() => finish(bestMove(moves, level, opts)), 220);
  });
}

function triggerBotTurn(g) {
  const opts = {
    blockTwoEnds: !!g.prefs?.blockTwoEnds,
    boardLimit: g.prefs?.boardLimit || 0,
  };
  if ((g.mode !== "bot" && g.mode !== "puzzle") || g.closed || g.timeoutWinner)
    return;
  const st = analyze(g.moves, opts);
  if (st.result || st.turn === g.seat) return;
  const lvl = g.mode === "puzzle" ? "extreme" : g.level;
  computeBotMove([...g.moves], lvl, opts).then((choice) => {
    if (
      !choice ||
      g !== game ||
      g.timeoutWinner ||
      analyze(g.moves, opts).result
    )
      return;
    const botSide = st.turn;
    g.moves.push(choice);
    beep(botSide === 1 ? 710 : 510, botSide, botSide === 1 ? skinX : skinO);
    paint();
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

function enterReplay(g) {
  if (!g || game !== g || !g.moves.length) return;
  clearTimeout(timer);
  $("toast").textContent = "";
  replayIdx = g.moves.length;
  renderReplay(g);
}

function exitReplay() {
  if (replayIdx < 0) return;
  replayIdx = -1;
  setMoveNumbers(null);
  if ($("replay-group")) $("replay-group").hidden = true;
}

function renderReplay(g) {
  if (!g || game !== g || replayIdx < 0) return;
  const total = g.moves.length;
  replayIdx = Math.max(0, Math.min(total, replayIdx));
  const slice = g.moves.slice(0, replayIdx);
  const st = analyze(slice, {
    blockTwoEnds: !!g.prefs?.blockTwoEnds,
    boardLimit: g.prefs?.boardLimit || 0,
  });
  setMoveNumbers(slice);
  paintBoard(st, false, false);
  const grp = $("replay-group");
  if (grp) {
    grp.hidden = false;
    $("rep-pos").textContent = `${replayIdx}/${total}`;
    $("rep-start").disabled = replayIdx <= 0;
    $("rep-prev").disabled = replayIdx <= 0;
    $("rep-next").disabled = replayIdx >= total;
    $("rep-end").disabled = replayIdx >= total;
  }
  $("status").textContent = t("replayTitle", { n: replayIdx, total });
}

if ($("rep-start"))
  $("rep-start").onclick = () => {
    if (!game) return;
    replayIdx = game.mode === "puzzle" ? game.baseMoves : 0;
    renderReplay(game);
  };
if ($("rep-prev"))
  $("rep-prev").onclick = () => {
    if (!game) return;
    const min = game.mode === "puzzle" ? game.baseMoves : 0;
    replayIdx = Math.max(min, replayIdx - 1);
    renderReplay(game);
  };
if ($("rep-next"))
  $("rep-next").onclick = () => {
    if (!game) return;
    replayIdx = Math.min(game.moves.length, replayIdx + 1);
    renderReplay(game);
  };
if ($("rep-end"))
  $("rep-end").onclick = () => {
    if (!game) return;
    replayIdx = game.moves.length;
    renderReplay(game);
  };

function showEnd(g, first) {
  if (game !== g || g.closed || g.busy || !g.checked || g.leaving) return;
  const goal = g.prefs?.seriesGoal || 1;
  const targetWins = Math.ceil(goal / 2);

  // Puzzle result branch
  if (g.mode === "puzzle") {
    const solved = g.checked === 1;
    const pz = g.puzzle;
    const nextPz = PUZZLES.find((p) => p.id === pz.id + 1);
    if (first && solved) {
      markPuzzleSolved(pz.id);
      updatePuzzleBadge();
      haptic([20, 40, 35]);
    }
    const playMusic = first && solved && musicOn && masterVol > 0;
    if (playMusic) ensureAudio(true);
    resultView({
      g,
      result: solved ? 1 : 2,
      win: solved,
      customTitle: solved ? t("puzzleSolvedTitle") : t("puzzleFailedTitle"),
      customSummary: solved
        ? pz.title[getLang()] || pz.title.vi
        : t("puzzleFailedDesc"),
      rematchLabel: solved && nextPz ? t("puzzleNextBtn") : t("puzzleRetryBtn"),
      popup,
      icons,
      play: () => {
        stopMusic();
        exitReplay();
        if (solved && nextPz) startPuzzle(nextPz.id);
        else startPuzzle(pz.id);
      },
      leave: () => {
        exitReplay();
        home();
        openPuzzles();
      },
      onReview: () => enterReplay(g),
      music: playMusic,
      volume: volScale(),
      skinId: solved ? skinX : skinO,
      winnerSkin: skinX,
      onLoseAudio: (id) => {
        const ctx = ensureAudio();
        if (ctx) playSkinSound(ctx, "lose", 1, id, volScale());
      },
    });
    return;
  }

  const win = g.checked !== 3 && (!g.seat || g.checked === g.seat);
  const mySide = g.seat || (g.checked === 2 ? 2 : 1);
  const winnerSkin = g.checked === 2 ? skinO : skinX;
  const activeSkin = win ? winnerSkin : mySide === 2 ? skinO : skinX;
  if (first && win) haptic([20, 40, 35]);

  // Series champion check (BO3 / BO5)
  let customTitle = "";
  let rematchLabel = "";
  let seriesLine = "";
  if (goal > 1 && g.series) {
    const sA = g.room || g.mode === "bot" ? g.series.me : g.series.p1;
    const sB = g.room || g.mode === "bot" ? g.series.opp : g.series.p2;
    const champ = sA >= targetWins || sB >= targetWins;
    seriesLine = `${t("badgeBO", { n: goal })} · ${t("seriesScore", { me: sA, opp: sB })}`;
    if (champ) {
      if (g.mode === "local") {
        const wName = sA >= targetWins ? g.prefs?.p1Name || t("player1") : g.prefs?.p2Name || t("player2");
        customTitle = `🏆 ${wName} · ${t("seriesChampTitle", { n: goal })}`;
      } else if (sA >= targetWins) {
        customTitle = `🏆 ${t("seriesChampTitle", { n: goal })}`;
      }
      rematchLabel = g.room ? "" : t("seriesNewMatch");
    } else if (!g.room) {
      rematchLabel = t("seriesNextRound");
    }
  }

  const playMusic = first && musicOn && masterVol > 0;
  if (playMusic) ensureAudio(true);
  resultView({
    g,
    result: g.checked,
    win,
    timeout: !!g.timedOut,
    customTitle,
    rematchLabel,
    seriesLine,
    popup,
    icons,
    play: () => {
      stopMusic();
      exitReplay();
      if (g.room) {
        send(g, "again");
      } else if (goal > 1 && g.series) {
        const sA = g.mode === "bot" ? g.series.me : g.series.p1;
        const sB = g.mode === "bot" ? g.series.opp : g.series.p2;
        const over = sA >= targetWins || sB >= targetWins;
        offline(
          g.mode,
          g.level,
          g.prefs,
          over
            ? null
            : {
                series: { ...g.series },
                round: (g.round || 1) + 1,
                swapSeat: g.mode === "bot" ? 3 - g.seat : 0,
              },
        );
      } else {
        offline(g.mode, g.level, g.prefs);
      }
    },
    leave: () => exitGame(g),
    onReview: () => enterReplay(g),
    music: playMusic,
    volume: volScale(),
    skinId: activeSkin,
    winnerSkin,
    onLoseAudio: (id) => {
      const ctx = ensureAudio();
      if (ctx) playSkinSound(ctx, "lose", mySide, id, volScale());
    },
  });
  refreshResult(g);
}

function allowed(g, state) {
  return (
    !g.result &&
    !g.timeoutWinner &&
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
  const { moves, mode, room, seat, prefs = {} } = g;
  const state = analyze(moves, {
    blockTwoEnds: !!prefs.blockTwoEnds,
    boardLimit: prefs.boardLimit || 0,
  });
  const { turn, last } = state;
  let result = state.result || g.timeoutWinner || g.result || 0;
  if (mode === "puzzle" && !result) {
    const used = Math.ceil((moves.length - g.baseMoves) / 2);
    if (used >= g.puzzle.maxMoves && turn === 2) {
      // Player used all allowed moves without making 5!
      result = 2;
    }
  }
  const online = mode === "online";
  const lvl = g.mode === "bot" ? levelById(g.level) : null;
  const lvlName = lvl ? levelLabel(lvl).name : "";
  const names =
    mode === "puzzle"
      ? [t("you"), t("puzzleMatchTitle", { n: g.puzzle.id })]
      : mode === "local"
        ? [prefs.p1Name || t("player1"), prefs.p2Name || t("player2")]
        : mode === "bot"
          ? seat === 1
            ? [t("you"), t("botName", { level: lvlName })]
            : [t("botName", { level: lvlName }), t("you")]
          : seat === 1
            ? [t("you"), g.ready ? t("opponent") : t("waitingFriend")]
            : [t("opponent"), t("you")];
  $("title").textContent = online
    ? g.round > 1
      ? `${room} · ${t("roundBadge", { n: g.round })}`
      : room
    : mode === "puzzle"
      ? `${t("puzzleMatchTitle", { n: g.puzzle.id })} · ${g.puzzle.title[getLang()] || g.puzzle.title.vi}`
      : mode === "bot"
        ? t("matchBotTitle", { level: lvlName })
        : t("matchLocalTitle");
  const minUndo = mode === "puzzle" ? g.baseMoves : 0;
  $("undo").hidden = online || prefs.allowUndo === false;
  $("undo").disabled = moves.length <= minUndo || !!result;
  $("copy").hidden = !online;
  if ($("hint")) {
    $("hint").hidden = online || !!result;
    $("hint").disabled = hintBusy || !allowed(g, state);
  }
  if ($("emote-btn")) {
    $("emote-btn").hidden = !online || !g.ready || !!g.closed;
  }
  if (!online && $("emote-tray")) $("emote-tray").hidden = true;

  // Live BO3/BO5 & Online series score badges
  const showSeries =
    !mode.startsWith("puzzle") &&
    ((prefs.seriesGoal || 1) > 1 ||
      (g.series && (g.series.me + g.series.opp > 0 || g.series.p1 + g.series.p2 > 0)));
  if ($("s1") && $("s2")) {
    $("s1").hidden = !showSeries;
    $("s2").hidden = !showSeries;
    if (showSeries && g.series) {
      if (mode === "local") {
        $("s1").textContent = String(g.series.p1 || 0);
        $("s2").textContent = String(g.series.p2 || 0);
      } else {
        $("s1").textContent = String(seat === 1 ? g.series.me : g.series.opp);
        $("s2").textContent = String(seat === 2 ? g.series.me : g.series.opp);
      }
    }
  }

  for (const n of [1, 2]) {
    const p = $("p" + n);
    p.querySelector("span:not(.mark)").textContent = names[n - 1];
    p.classList.toggle(
      "active",
      g.ready && !g.closed && (result || turn) === n,
    );
    const isOppSlot = online && g.ready && !g.closed && n !== seat;
    p.classList.toggle("peer-online", isOppSlot && !!g.peerOnline);
    p.classList.toggle("peer-away", isOppSlot && !!g.peerAway);
  }
  if (replayIdx < 0) {
    paintBoard(state, allowed(g, state) && !result, reset);
  }
  $("step").textContent =
    mode === "puzzle"
      ? t("puzzleMovesLeft", {
          n: Math.max(0, g.puzzle.maxMoves - Math.ceil((moves.length - g.baseMoves) / 2)),
        })
      : last
        ? t("moveCount", { n: moves.length })
        : t("boardCenter");
  $("locate").title = last ? t("backToMove") + " · " + last : t("boardCenter");
  $("locate").ariaLabel = $("locate").title;
  const iVoted = !!(online && g.votes?.includes(seat));
  const oppVoted = !!(online && g.votes?.length && !iVoted);
  $("again").hidden = !result || !!g.closed;
  $("again").disabled = !!g.busy;
  $("again").classList.toggle("rematch-pulse", oppVoted);
  $("again").textContent = iVoted
    ? t("resultWaitRematchCount")
    : oppVoted
      ? t("resultAcceptRematch")
      : t("playAgain");
  if (result && !g.checked && !g.busy && !g.closed) {
    g.checked = result;
    if (g.series) {
      if (mode === "local") {
        if (result === 1) g.series.p1++;
        else if (result === 2) g.series.p2++;
        else g.series.draws++;
      } else if (online || mode === "bot") {
        if (result === 3) g.series.draws++;
        else if (result === seat) g.series.me++;
        else g.series.opp++;
      }
    }
    if (online || mode === "bot") {
      recordMatch({
        mode,
        level: g.level,
        outcome: result === 3 ? "draw" : result === seat ? "win" : "lose",
      });
    }
    if (online) scheduleIdleRoomCleanup(g);
    stopTurnTimer();
    clearTimeout(resultTimer);
    resultTimer = setTimeout(() => showEnd(g, true), g.timedOut || mode === "puzzle" ? 260 : 720);
  }
  if (!result && g.checked) {
    g.checked = 0;
    exitReplay();
    clearTimeout(idleCleanupTimer);
    clearEnd();
  }
  refreshResult(g);
  updateTurnTimerUI(g, state);

  let status;
  if (replayIdx >= 0) status = t("replayTitle", { n: replayIdx, total: moves.length });
  else if (g.closed) status = t("roomClosed");
  else if (g.lost) status = t("disconnected");
  else if (!g.ready) status = t("waitingPlayer");
  else if (g.peerAway && !result) status = t("peerAway");
  else if (mode === "puzzle") {
    const left = Math.max(0, g.puzzle.maxMoves - Math.ceil((moves.length - g.baseMoves) / 2));
    status = result === 1
      ? t("puzzleSolvedTitle")
      : result === 2
        ? t("puzzleFailedTitle")
        : t("puzzleGoalBadge", { n: left });
  } else if (result)
    status =
      result === 3
        ? t("draw")
        : t("winMark", { mark: result === 1 ? "X" : "O" }) +
          (g.timedOut ? " · " + t("resultTimeoutTag") : "");
  else if (mode === "local")
    status = t("turnOf", { mark: turn === 1 ? "X" : "O" });
  else if (turn === seat) status = t("yourTurn");
  else status = online ? t("oppTurn") : t("botThinking");
  if (
    online &&
    !g.closed &&
    result &&
    g.votes.length &&
    !g.votes.includes(seat)
  )
    status = t("rematchInviteStatus");
  if ($("status").textContent !== status) $("status").textContent = status;
}

function roomPrefsPayload(prefs = {}) {
  return {
    turnTime: VALID_TIMERS.includes(prefs.turnTime) ? prefs.turnTime : 0,
    timeoutMode: "auto",
    boardLimit: prefs.boardLimit === 15 ? 15 : 0,
    seriesGoal: prefs.seriesGoal === 3 || prefs.seriesGoal === 5 ? prefs.seriesGoal : 1,
    blockTwoEnds: !!prefs.blockTwoEnds,
    theme: prefs.theme || "",
    skinX: prefs.skinX || "",
    skinO: prefs.skinO || "",
  };
}

function hasCustomPrefs(prefs = {}) {
  return !!(
    prefs.turnTime > 0 ||
    prefs.boardLimit === 15 ||
    (prefs.seriesGoal || 1) > 1 ||
    prefs.blockTwoEnds ||
    prefs.theme ||
    prefs.skinX ||
    prefs.skinO
  );
}

function showFloatingEmote({ emoji, key, seat, skin }) {
  const host = $("emote-float");
  if (!host) return;
  const el = document.createElement("div");
  el.className = "emote-bubble " + (seat === 2 ? "from-right" : "from-left");
  const icon = skin && skin !== "basic" ? markHTML(seat || 1, skin, false) : "";
  el.innerHTML = `${icon}<b>${emoji}</b><span>${t(key)}</span>`;
  host.appendChild(el);
  beep(seat === 1 ? 820 : 640, seat || 1, "basic");
  setTimeout(() => el.remove(), 2200);
}

function renderEmoteTray() {
  const tray = $("emote-tray");
  if (!tray) return;
  tray.innerHTML = EMOTES.map(
    (e) =>
      `<button type="button" class="emote-opt" data-em-key="${e.key}" data-em-ico="${e.emoji}" title="${t(e.key)}"><span>${e.emoji}</span><small>${t(e.key)}</small></button>`,
  ).join("");
  tray.querySelectorAll("[data-em-key]").forEach((btn) => {
    btn.onclick = () => {
      if (!game?.room || game.closed) return;
      const now = performance.now();
      if (now - lastEmoteAt < 1100) return;
      lastEmoteAt = now;
      const payload = {
        emoji: btn.dataset.emIco,
        key: btn.dataset.emKey,
        seat: game.seat,
        skin: game.seat === 1 ? skinX : skinO,
      };
      tray.hidden = true;
      showFloatingEmote(payload);
      watcher?.sendEmote(payload);
    };
  });
}

if ($("emote-btn")) {
  $("emote-btn").onclick = () => {
    const tray = $("emote-tray");
    if (!tray) return;
    if (tray.hidden) renderEmoteTray();
    tray.hidden = !tray.hidden;
  };
}

if ($("hint")) {
  $("hint").onclick = async () => {
    const g = game;
    if (!g || g.room || hintBusy || g.checked) return;
    const opts = {
      blockTwoEnds: !!g.prefs?.blockTwoEnds,
      boardLimit: g.prefs?.boardLimit || 0,
    };
    const st = analyze(g.moves, opts);
    if (!allowed(g, st)) return;
    if (g.mode === "puzzle" && g.moves.length === g.baseMoves && g.puzzle?.hint) {
      setHintCell(g.puzzle.hint);
      toast(t("hintToast"));
      haptic(8);
      return;
    }
    hintBusy = true;
    $("hint").disabled = true;
    toast(t("hintBusy"));
    const choice = await computeBotMove([...g.moves], "hard", opts);
    hintBusy = false;
    if (game !== g || g.checked) return;
    $("hint").disabled = false;
    if (choice) {
      setHintCell(choice);
      toast(t("hintToast"));
      haptic(8);
    }
  };
}

function scheduleIdleRoomCleanup(g) {
  clearTimeout(idleCleanupTimer);
  if (!g?.room || g.closed) return;
  // Auto-clean finished rooms left idle for 5 minutes with no rematch activity
  idleCleanupTimer = setTimeout(() => {
    if (game !== g || g.closed || !g.checked) return;
    leaveKeepalive(g.token, g.room);
    watcher?.notify({ closed: true });
    closed(g);
  }, 300000);
}

function start(g) {
  clearEnd();
  exitReplay();
  cancelBot();
  stopTurnTimer();
  clearTimeout(peerAwayTimer);
  clearTimeout(idleCleanupTimer);
  clearBoardFX();
  if ($("emote-tray")) $("emote-tray").hidden = true;
  if ($("emote-float")) $("emote-float").replaceChildren();
  dialog.close();
  g.prefs = g.prefs || {};
  setBoardLimit(g.prefs.boardLimit || 0);
  if (g.mode !== "puzzle") {
    g.series = g.series || { me: 0, opp: 0, p1: 0, p2: 0, draws: 0 };
  }
  if (g.room) {
    g.peerOnline = false;
    g.peerAway = false;
    g.peerEverSeen = false;
    g.isHost = g.seat === 1 && !g.ready;
  }
  game = g;
  // Apply optional room-specific Theme & Skins without overwriting global defaults!
  renderTheme(g.prefs.theme || globalTheme);
  renderSkins(g.prefs.skinX || globalSkinX, g.prefs.skinO || globalSkinO);
  $("menu").hidden = true;
  $("match").hidden = false;
  revealView($("match"));
  paint(true);
  if (g.room) {
    pruneSeatTokens(g.room);
    store.set("seat:" + g.room, g.token);
    history.replaceState(null, "", inviteUrlFor(g.room, g.prefs));
    watcher = watch(g, {
      onSync: () => sync(g),
      onState: (payload) => applyRealtimeState(g, payload),
      onPrefs: (remotePrefs) => {
        if (game !== g || g.closed || g.isHost) return;
        const p = roomPrefsPayload(remotePrefs);
        if (!hasCustomPrefs(p)) return;
        g.prefs = { ...g.prefs, ...p };
        setBoardLimit(g.prefs.boardLimit || 0);
        renderTheme(g.prefs.theme || globalTheme);
        renderSkins(g.prefs.skinX || globalSkinX, g.prefs.skinO || globalSkinO);
        history.replaceState(null, "", inviteUrlFor(g.room, g.prefs));
        paint(false);
      },
      onEmote: (payload) => {
        if (game !== g || g.closed || !payload?.emoji) return;
        showFloatingEmote(payload);
      },
      onPrefsRequest: () => {
        if (game === g && !g.closed && hasCustomPrefs(g.prefs)) {
          watcher?.sendPrefs(roomPrefsPayload(g.prefs));
        }
      },
      onPresence: ({ peerPresent }) => {
        if (game !== g || g.closed) return;
        if (peerPresent) {
          clearTimeout(peerAwayTimer);
          g.peerEverSeen = true;
          g.peerOnline = true;
          if (g.peerAway) {
            g.peerAway = false;
            paint(false);
          } else {
            // Update online indicator dot cleanly
            for (const n of [1, 2]) {
              const p = $("p" + n);
              if (p) p.classList.toggle("peer-online", g.ready && n !== g.seat);
            }
          }
        } else if (g.peerEverSeen && g.ready) {
          g.peerOnline = false;
          // 4s grace window so a quick browser refresh by opponent never flickers "away"
          clearTimeout(peerAwayTimer);
          peerAwayTimer = setTimeout(() => {
            if (game !== g || g.closed || g.peerOnline) return;
            g.peerAway = true;
            paint(false);
          }, 4000);
        }
      },
    });
    if (!g.ready) invite();
  } else if (g.mode === "bot" && g.seat === 2) {
    triggerBotTurn(g);
  }
}

function offline(mode, level = botLevel, prefs = {}, carry = null) {
  let seat = 0;
  if (mode === "bot") {
    if (carry?.swapSeat) {
      seat = carry.swapSeat;
    } else {
      const fs = prefs.firstSide || "x";
      seat =
        fs === "o" ? 2 : fs === "random" ? (Math.random() < 0.5 ? 1 : 2) : 1;
    }
  }
  start({
    mode,
    level: mode === "bot" ? levelById(level).id : null,
    moves: [],
    seat,
    round: carry?.round || 1,
    series: carry?.series || { me: 0, opp: 0, p1: 0, p2: 0, draws: 0 },
    ready: true,
    prefs: { ...prefs },
  });
}

function botMenu(configOpen = false) {
  const cards = LEVELS.map((l) => {
    const lbl = levelLabel(l);
    return `<button type="button" class="level-card ${l.tone}${l.id === botLevel ? " selected" : ""}" data-bot-level="${l.id}">
      <span class="level-icon">${l.badge}</span>
      <span class="level-info"><strong>${lbl.name}</strong><span>${lbl.desc}</span></span>
      <i data-lucide="check" class="level-check"></i>
    </button>`;
  }).join("");
  popup(
    t("botPickerTitle"),
    `<div class="room-setup">
      <div class="levels">${cards}</div>
      ${renderRoomConfigHTML("bot", roomDraft, !configOpen)}
      <button type="button" class="primary setup-start" id="start-match"><i data-lucide="play"></i>${t("startMatchBtn")}</button>
    </div>`,
  );
  icons();
  dialog.querySelectorAll("[data-bot-level]").forEach((btn) => {
    btn.onclick = () => {
      botLevel = btn.dataset.botLevel;
      store.set("botLevel", botLevel);
      dialog
        .querySelectorAll("[data-bot-level]")
        .forEach((b) => b.classList.toggle("selected", b === btn));
    };
  });
  bindRoomConfig(roomDraft, (open) => botMenu(open));
  $("start-match").onclick = () =>
    offline("bot", botLevel, buildPrefsFromDraft(roomDraft));
}

function localMenu() {
  popup(
    t("localSetupTitle"),
    `<div class="room-setup">
      ${renderRoomConfigHTML("local", roomDraft, false, true)}
      <button type="button" class="primary setup-start" id="start-match"><i data-lucide="play"></i>${t("startMatchBtn")}</button>
    </div>`,
  );
  icons();
  bindRoomConfig(roomDraft, () => localMenu());
  $("start-match").onclick = () =>
    offline("local", null, buildPrefsFromDraft(roomDraft));
}

$("bot").onclick = () => botMenu(false);
$("local").onclick = () => localMenu();

function move(i) {
  const g = game;
  if (!g || replayIdx >= 0) return;
  const opts = {
    blockTwoEnds: !!g.prefs?.blockTwoEnds,
    boardLimit: g.prefs?.boardLimit || 0,
  };
  const state = analyze(g.moves, opts);
  if (!allowed(g, state) || !isInBounds(i, opts.boardLimit) || state.board.has(i))
    return;
  beep(
    state.turn === 1 ? 710 : 510,
    state.turn,
    state.turn === 1 ? skinX : skinO,
  );
  haptic(10);
  if (g.room) {
    send(g, "move", i);
    return;
  }
  g.moves.push(i);
  paint();
  const after = analyze(g.moves, opts);
  if (
    (g.mode === "bot" || g.mode === "puzzle") &&
    !after.result &&
    !g.checked
  ) {
    triggerBotTurn(g);
  }
}

$("undo").onclick = () => {
  if (!game || game.prefs?.allowUndo === false || replayIdx >= 0) return;
  cancelBot();
  const m = game.moves;
  const minLen = game.mode === "puzzle" ? game.baseMoves : 0;
  if (m.length <= minLen) return;
  if (game.mode === "bot" || game.mode === "puzzle") {
    const botMovedLast =
      (game.seat === 1 && m.length % 2 === 0) ||
      (game.seat === 2 && m.length % 2 === 1);
    const take = botMovedLast && m.length - minLen >= 2 ? 2 : 1;
    m.splice(-take);
    if (game.mode === "bot" && game.seat === 2 && m.length === 0) {
      paint();
      triggerBotTurn(game);
      return;
    }
  } else {
    m.splice(-1);
  }
  paint();
};

$("again").onclick = () => {
  clearTimeout(resultTimer);
  exitReplay();
  showEnd(game, false);
};

function home() {
  cancelPending();
  clearEnd();
  exitReplay();
  cancelBot();
  stopTurnTimer();
  clearTimeout(peerAwayTimer);
  clearTimeout(idleCleanupTimer);
  clearBoardFX();
  setBoardLimit(0);
  if ($("emote-tray")) $("emote-tray").hidden = true;
  watcher?.close();
  watcher = null;
  game = null;
  dialog.close();
  // Restore user's global Theme & Skins after leaving a customized room!
  renderTheme(globalTheme);
  renderSkins(globalSkinX, globalSkinO);
  updatePuzzleBadge();
  $("menu").hidden = false;
  $("match").hidden = true;
  revealView($("menu"));
  history.replaceState(null, "", "/");
}

function back() {
  if (
    !game ||
    game.closed ||
    game.mode === "puzzle" ||
    (!game.room &&
      (!game.moves.length ||
        game.timeoutWinner ||
        analyze(game.moves, {
          blockTwoEnds: !!game.prefs?.blockTwoEnds,
          boardLimit: game.prefs?.boardLimit || 0,
        }).result))
  )
    return home();
  if (game.checked) {
    clearTimeout(resultTimer);
    showEnd(game, false);
    return;
  }
  popup(
    t("exitTitle"),
    `<div class="exit-panel">
     <i data-lucide="log-out"></i>
     <p>${game.room ? t("exitRoomDesc") : t("exitLocalDesc")}</p>
     <button class="primary" id="stay"><i data-lucide="play"></i>${t("stayBtn")}</button>
     <button id="exit" class="secondary"><i data-lucide="house"></i>${t("exitBtn")}</button>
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
  stopTurnTimer();
  clearTimeout(peerAwayTimer);
  clearTimeout(idleCleanupTimer);
  if (g.room && !g.closed) {
    const action = $("exit") || $("return");
    if (action) action.disabled = true;
    try {
      await rpc("leave", g.token, g.room);
      store.remove("seat:" + g.room);
      if (game === g) watcher?.notify({ closed: true });
    } catch (e) {
      if (e.message === "NO_ROOM") store.remove("seat:" + g.room);
      if (game === g && e.message !== "NO_ROOM") toast(t("errCloseRoom"));
    }
  } else if (g.room) {
    store.remove("seat:" + g.room);
  }
  if (game === g) home();
}
$("brand").onclick = $("back").onclick = back;

// Clean up room in Supabase when closing tab if match is finished or opponent has already left
// (preserves seamless single-player browser refresh during an active match when peer is still present!)
window.addEventListener("pagehide", () => {
  const g = game;
  if (!g?.room || g.closed || g.leaving) return;
  const peerStillThere = watcher?.getState?.().peerPresent;
  const finishedOrAlone =
    (g.checked && !peerStillThere) ||
    (g.peerEverSeen && !peerStillThere) ||
    (!g.ready && !g.moves?.length);
  if (finishedOrAlone) {
    leaveKeepalive(g.token, g.room);
    store.remove("seat:" + g.room);
  }
});

function onlineMenu(code = "", configOpen = false) {
  preloadRealtime();
  popup(
    t("onlineTitle"),
    `<div class="room-setup">
      ${renderRoomConfigHTML("online", roomDraft, !configOpen)}
      <button class="primary" id="new">${t("createRoom")}</button>
      <div class="sep">${t("orSep")}</div>
      <form id="join"><input id="code" aria-label="${t("roomCodeAria")}" placeholder="${t("roomCodePlaceholder")}" maxlength="6" minlength="6" required autocomplete="off" spellcheck="false"><button class="secondary">${t("joinRoom")}</button></form>
    </div>`,
  );
  icons();
  bindRoomConfig(roomDraft, (open) => onlineMenu($("code")?.value || code, open));
  $("code").value = code;
  $("code").oninput = (e) =>
    (e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""));
  $("new").onclick = () => enter(undefined, buildPrefsFromDraft(roomDraft));
  $("join").onsubmit = (e) => {
    e.preventDefault();
    enter($("code").value.toUpperCase());
  };
}
$("online").onclick = () => onlineMenu("", false);

async function enter(room, customPrefs) {
  if (loading) return;
  if (!navigator.onLine) return toast(t("needNetwork"));
  loading = true;
  const controls = [...dialog.querySelectorAll("button,input")];
  controls.forEach((el) => (el.disabled = true));
  const button = room ? $("join").querySelector("button") : $("new");
  const label = button.textContent;
  button.textContent = t("connecting");
  try {
    const token = (room && store.get("seat:" + room)) || crypto.randomUUID();
    const data = await rpc(room ? "join" : "create", token, room);
    const prefs = customPrefs || parseRoomParams(location.search);
    start({ ...data, token, mode: "online", prefs });
  } catch (e) {
    toast(
      {
        FULL_ROOM: t("errFull"),
        NO_ROOM: t("errNoRoom"),
      }[e.message] || t("errConnect"),
    );
  } finally {
    loading = false;
    controls.forEach((el) => (el.disabled = false));
    button.textContent = label;
  }
}

function inviteUrlFor(code, prefs = {}) {
  const qs = new URLSearchParams();
  qs.set("room", code);
  if (prefs.turnTime > 0) qs.set("tm", String(prefs.turnTime));
  if (prefs.turnTime > 0 && prefs.timeoutMode === "auto") qs.set("to", "auto");
  if (prefs.boardLimit === 15) qs.set("sz", "15");
  if (prefs.seriesGoal === 3 || prefs.seriesGoal === 5)
    qs.set("bo", String(prefs.seriesGoal));
  if (prefs.blockTwoEnds) qs.set("b2", "1");
  if (prefs.theme) qs.set("th", prefs.theme);
  if (prefs.skinX) qs.set("sx", prefs.skinX);
  if (prefs.skinO) qs.set("so", prefs.skinO);
  return location.origin + location.pathname + "?" + qs.toString();
}

function parseRoomParams(search) {
  const qs = new URLSearchParams(search);
  const tm = Number(qs.get("tm") || 0);
  const bo = Number(qs.get("bo") || 1);
  const th = qs.get("th");
  const sx = qs.get("sx");
  const so = qs.get("so");
  return {
    turnTime: VALID_TIMERS.includes(tm) ? tm : 0,
    timeoutMode: qs.get("to") === "auto" ? "auto" : "lose",
    boardLimit: qs.get("sz") === "15" ? 15 : 0,
    seriesGoal: bo === 3 || bo === 5 ? bo : 1,
    blockTwoEnds: qs.get("b2") === "1",
    allowUndo: false,
    theme: th && THEMES.some((x) => x.id === th) ? th : "",
    skinX: sx && SKINS.some((x) => x.id === sx) ? sx : "",
    skinO: so && SKINS.some((x) => x.id === so) ? so : "",
  };
}

async function share() {
  const url = game?.room ? inviteUrlFor(game.room, game.prefs) : location.href;
  try {
    await navigator.clipboard.writeText(url);
    const btn = $("share");
    if (dialog.open && btn) {
      const span = btn.querySelector("span") || btn;
      span.textContent = t("copied");
    } else {
      toast(t("copiedLinkToast"));
    }
  } catch {
    toast(t("roomLabelToast", { code: game.room }));
  }
}

async function copyRoomCode() {
  if (!game?.room) return;
  try {
    await navigator.clipboard.writeText(game.room);
    const btn = $("copy-code");
    if (btn) {
      const span = btn.querySelector("span") || btn;
      span.textContent = t("copied");
    }
    toast(t("copiedCodeToast", { code: game.room }));
  } catch {
    toast(t("roomLabelToast", { code: game.room }));
  }
}

async function nativeShare() {
  if (!game?.room || !navigator.share) return share();
  try {
    await navigator.share({
      title: t("docTitle"),
      text: t("shareInviteText", { code: game.room }),
      url: inviteUrlFor(game.room, game.prefs),
    });
  } catch {}
}

async function invite() {
  if (!game?.room) return;
  const prefs = game.prefs || {};
  const url = inviteUrlFor(game.room, prefs);
  const badges = [];
  if (prefs.boardLimit === 15) badges.push(`📐 ${t("badgeSize15")}`);
  if ((prefs.seriesGoal || 1) > 1)
    badges.push(`🏆 ${t("badgeBO", { n: prefs.seriesGoal })}`);
  if (prefs.turnTime > 0)
    badges.push(
      `⏱ ${t("badgeTimer", { s: prefs.turnTime })} · ${t("badgeAutoMove")}`,
    );
  if (prefs.blockTwoEnds) badges.push(`🛡 ${t("badgeBlockTwo")}`);
  if (prefs.theme) badges.push(`🎨 ${themeLabel(themeById(prefs.theme)).name}`);

  popup(
    t("inviteTitle"),
    `<div class="invite-panel">
      <div class="qr-card" id="invite-qr" aria-label="QR Code"></div>
      <p class="qr-hint">${t("inviteQrHint")}</p>
      ${badges.length ? `<div class="invite-badges">${badges.map((b) => `<span>${b}</span>`).join("")}</div>` : ""}
      <div class="code-box">
        <span>${t("roomCodeLabel")}</span>
        <strong id="roomcode">${game.room}</strong>
      </div>
      <div class="invite-actions">
        <button type="button" class="primary" id="share"><i data-lucide="link"></i><span>${t("copyLink")}</span></button>
        <button type="button" class="secondary" id="copy-code"><i data-lucide="copy"></i><span>${t("copyCode")}</span></button>
        ${typeof navigator.share === "function" ? `<button type="button" class="secondary" id="native-share"><i data-lucide="share-2"></i><span>${t("shareNative")}</span></button>` : ""}
      </div>
      ${game.ready ? "" : `<p class="invite-wait"><i></i>${t("waitingPlayer")}</p>`}
    </div>`,
  );
  icons();
  $("share").onclick = share;
  $("copy-code").onclick = copyRoomCode;
  if ($("native-share")) $("native-share").onclick = nativeShare;
  try {
    const svg = await QRCode.toString(url, {
      type: "svg",
      margin: 1,
      width: 168,
      errorCorrectionLevel: "M",
      color: { dark: "#182e55", light: "#ffffff" },
    });
    const qrEl = $("invite-qr");
    if (qrEl) qrEl.innerHTML = svg;
  } catch {}
}

$("copy").onclick = () => invite();

function publicSnapshot(data) {
  return {
    rev: data.rev,
    ready: data.ready,
    moves: data.moves,
    result: data.result,
    votes: data.votes,
    round: data.round,
  };
}

function applyRealtimeState(g, payload) {
  if (game !== g || g.closed) return;
  if (payload.closed) {
    closed(g);
    return;
  }
  if (typeof payload.rev !== "number" || payload.rev <= g.rev) return;
  const roundDelta = (payload.round || g.round) - (g.round || 1);
  // Compute our own seat after round swap without trusting sender's seat
  const nextSeat =
    roundDelta > 0 && roundDelta % 2 === 1 ? 3 - g.seat : g.seat;
  apply(g, {
    ...payload,
    seat: nextSeat,
  });
  // On round transition, also run a quiet authoritative DB sync to verify seat parity
  if (roundDelta > 0) sync(g);
}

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
    haptic(8);
  }
  const newRound = g.round !== data.round;
  if (newRound) {
    g.timeoutWinner = 0;
    g.timedOut = false;
    clearTimeout(idleCleanupTimer);
  }
  Object.assign(g, data, { lost: false });
  if (changed) {
    paint(newRound);
    if (newRound && g.room) {
      toast(t("rematchReadyToast", { n: g.round }));
    }
  }
}

function closed(g) {
  if (game !== g || g.closed) return;
  g.closed = true;
  stopTurnTimer();
  clearTimeout(peerAwayTimer);
  clearTimeout(idleCleanupTimer);
  if (g.room) store.remove("seat:" + g.room);
  watcher?.close();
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
    watcher?.notify(publicSnapshot(data));
  } catch (e) {
    if (game !== g) return;
    if (action === "move" && before === g.rev) g.moves.pop();
    // Atomic simultaneous rematch handling: if both players clicked Rematch at the same millisecond,
    // sync the latest revision silently and auto-submit our rematch vote once!
    if (action === "again" && e.message === "STALE") {
      await sync(g);
      if (
        game === g &&
        !g.closed &&
        g.result &&
        !g.votes?.includes(g.seat)
      ) {
        try {
          const retry = await rpc("again", g.token, g.room, g.rev);
          if (game !== g) return;
          apply(g, retry);
          watcher?.notify(publicSnapshot(retry));
          return;
        } catch (e2) {
          disconnected(g, e2);
          await sync(g);
          return;
        }
      }
      return;
    }
    disconnected(g, e);
    await sync(g);
  } finally {
    g.busy = false;
    if (game === g) paint();
  }
}

const room = new URLSearchParams(location.search).get("room")?.toUpperCase();
if (/^[A-Z0-9]{6}$/.test(room)) {
  const urlPrefs = parseRoomParams(location.search);
  onlineMenu(room, false);
  enter(room, urlPrefs);
}
if (import.meta.env.PROD && "serviceWorker" in navigator)
  navigator.serviceWorker.register("/sw.js").catch(() => {});
