import { skinById } from "./cosmetics.js";

const reducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ---------- Handcrafted Canvas Particle Shape Library ----------
function drawStar(ctx, x, y, r, pts = 4, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < pts * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.38;
    const a = (i * Math.PI) / pts;
    const px = Math.cos(a) * rad,
      py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPetal(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.bezierCurveTo(r * 0.85, -r * 0.5, r * 0.75, r * 0.6, 0, r);
  ctx.bezierCurveTo(-r * 0.75, r * 0.6, -r * 0.85, -r * 0.5, 0, -r);
  ctx.fill();
  ctx.restore();
}

function drawHeart(ctx, x, y, r, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(0, r * 0.35);
  ctx.bezierCurveTo(0, -r * 0.3, -r, -r * 0.3, -r, r * 0.25);
  ctx.bezierCurveTo(-r, r * 0.85, 0, r * 1.15, 0, r * 1.4);
  ctx.bezierCurveTo(0, r * 1.15, r, r * 0.85, r, r * 0.25);
  ctx.bezierCurveTo(r, -r * 0.3, 0, -r * 0.3, 0, r * 0.35);
  ctx.fill();
  ctx.restore();
}

function drawSnowflake(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.lineWidth = Math.max(1, r * 0.2);
  ctx.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-r, 0);
    ctx.lineTo(r, 0);
    ctx.stroke();
    if (r >= 5.5) {
      const b = r * 0.56,
        t = r * 0.26;
      ctx.beginPath();
      ctx.moveTo(b, 0);
      ctx.lineTo(b + t, -t);
      ctx.moveTo(b, 0);
      ctx.lineTo(b + t, t);
      ctx.moveTo(-b, 0);
      ctx.lineTo(-b - t, -t);
      ctx.moveTo(-b, 0);
      ctx.lineTo(-b - t, t);
      ctx.stroke();
    }
    ctx.rotate(Math.PI / 3);
  }
  ctx.restore();
}

function drawBlossom(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(0, -r * 0.62, r * 0.48, 0, Math.PI * 2);
    ctx.fill();
    ctx.rotate((Math.PI * 2) / 5);
  }
  ctx.fillStyle = "#dc2626";
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.26, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawDiamond(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(r * 0.62, 0);
  ctx.lineTo(0, r);
  ctx.lineTo(-r * 0.62, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawCoin(ctx, x, y, r, flip) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(Math.max(0.22, Math.abs(Math.cos(flip))), 1);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#b45309";
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = "#fff4d6";
  ctx.fillRect(-r * 0.32, -r * 0.32, r * 0.64, r * 0.64);
  ctx.restore();
}

function drawLeaf(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(r * 0.35, -r * 0.3);
  ctx.lineTo(r * 0.95, -r * 0.2);
  ctx.lineTo(r * 0.45, r * 0.25);
  ctx.lineTo(r * 0.65, r * 0.85);
  ctx.lineTo(0, r * 0.55);
  ctx.lineTo(-r * 0.65, r * 0.85);
  ctx.lineTo(-r * 0.45, r * 0.25);
  ctx.lineTo(-r * 0.95, -r * 0.2);
  ctx.lineTo(-r * 0.35, -r * 0.3);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawBat(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot * 0.35);
  const flap = Math.sin(rot * 4) * 0.28;
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.25);
  ctx.quadraticCurveTo(r * 0.55, -r * (0.9 + flap), r * 1.25, -r * (0.2 - flap));
  ctx.quadraticCurveTo(r * 0.7, r * 0.15, r * 0.45, r * 0.45);
  ctx.lineTo(0, r * 0.18);
  ctx.lineTo(-r * 0.45, r * 0.45);
  ctx.quadraticCurveTo(-r * 0.7, r * 0.15, -r * 1.25, -r * (0.2 - flap));
  ctx.quadraticCurveTo(-r * 0.55, -r * (0.9 + flap), 0, -r * 0.25);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPaw(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot * 0.4);
  ctx.beginPath();
  ctx.arc(0, r * 0.22, r * 0.55, 0, Math.PI * 2);
  ctx.fill();
  const toes = [
    [-0.58, -0.35],
    [-0.2, -0.62],
    [0.2, -0.62],
    [0.58, -0.35],
  ];
  for (const [tx, ty] of toes) {
    ctx.beginPath();
    ctx.arc(tx * r, ty * r, r * 0.24, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawBubble(ctx, x, y, r) {
  ctx.save();
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.globalAlpha *= 0.7;
  ctx.beginPath();
  ctx.arc(x - r * 0.32, y - r * 0.32, Math.max(1.2, r * 0.24), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCrescent(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0.4, Math.PI * 2 - 0.4);
  ctx.arc(r * 0.42, 0, r * 0.78, Math.PI * 2 - 0.5, 0.5, true);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFeather(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(0, -r * 1.2);
  ctx.quadraticCurveTo(r * 0.7, -r * 0.2, 0, r * 1.1);
  ctx.quadraticCurveTo(-r * 0.7, -r * 0.2, 0, -r * 1.2);
  ctx.fill();
  ctx.restore();
}

function drawSprinkle(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.lineCap = "round";
  ctx.lineWidth = Math.max(2.5, r * 0.58);
  ctx.beginPath();
  ctx.moveTo(-r * 0.8, 0);
  ctx.lineTo(r * 0.8, 0);
  ctx.stroke();
  ctx.restore();
}

function drawPixel(ctx, x, y, r) {
  const s = Math.max(3, Math.round(r * 1.5));
  ctx.fillRect(Math.round(x - s / 2), Math.round(y - s / 2), s, s);
}

// ---------- 1. Ambient Theme Canvas ----------
let ambCanvas,
  ambCtx,
  ambType = null,
  ambItems = [],
  ambRipples = [],
  ambRaf = 0,
  ambW = 0,
  ambH = 0,
  ambLast = 0,
  ambPaused = false;

export function setDragging(active) {
  ambPaused = !!active;
  if (!ambPaused && ambType && !ambRaf && !document.hidden && !reducedMotion()) {
    ambLast = performance.now();
    ambRaf = requestAnimationFrame(tickAmbient);
  }
}

function ensureAmbientCanvas() {
  if (ambCanvas) return;
  ambCanvas = document.createElement("canvas");
  ambCanvas.id = "ambient-fx";
  ambCanvas.setAttribute("aria-hidden", "true");
  document.body.prepend(ambCanvas);
  ambCtx = ambCanvas.getContext("2d", { alpha: true, desynchronized: true });
  const resize = () => {
    // Cap ambient background DPR to 1.5 for massive mobile GPU fill-rate savings
    const dpr = Math.min(1.5, devicePixelRatio || 1);
    ambW = innerWidth;
    ambH = innerHeight;
    ambCanvas.width = Math.round(ambW * dpr);
    ambCanvas.height = Math.round(ambH * dpr);
    ambCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(ambRaf);
      ambRaf = 0;
    } else if (ambType && !reducedMotion()) {
      ambLast = performance.now();
      ambRaf = requestAnimationFrame(tickAmbient);
    }
  });
}

// Pre-rendered offscreen glow bokeh sprites (zero shadowBlur overhead in RAF loop!)
const glowCache = new Map();
function getGlowSprite(color) {
  let c = glowCache.get(color);
  if (c) return c;
  const s = 48;
  c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const gctx = c.getContext("2d");
  const g = gctx.createRadialGradient(s / 2, s / 2, 1, s / 2, s / 2, s / 2);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.28, color);
  g.addColorStop(1, "rgba(255,255,255,0)");
  gctx.fillStyle = g;
  gctx.fillRect(0, 0, s, s);
  glowCache.set(color, c);
  return c;
}

function makeAmbientItem(type, randomY = true) {
  const x = rand(-20, ambW + 20);
  const y = randomY
    ? rand(-20, ambH + 20)
    : type === "arcane" || type === "sunset" || type === "classic"
      ? ambH + rand(10, 40)
      : rand(-40, -10);
  if (type === "classic") {
    return {
      x,
      y,
      r: rand(6, 16),
      vx: rand(-6, 10),
      vy: rand(-14, -5),
      sway: rand(0, 6.28),
      kind: "glow",
      color: pick(["#ffffff", "#fef3c7", "#bae6fd"]),
      alpha: rand(0.18, 0.42),
    };
  }
  if (type === "sakura") {
    const isGlow = Math.random() < 0.24;
    return {
      x,
      y,
      r: isGlow ? rand(7, 15) : rand(5, 10),
      vx: isGlow ? rand(-6, 10) : rand(14, 34),
      vy: isGlow ? rand(-14, -5) : rand(22, 46),
      rot: rand(0, 6.28),
      vr: rand(-1.8, 1.8),
      sway: rand(0, 6.28),
      kind: isGlow ? "glow" : "petal",
      color: isGlow
        ? pick(["#fef08a", "#fbcfe8", "#ffffff"])
        : pick(["#ff9ec4", "#ffb8d6", "#ffd6e8", "#ff7eb3"]),
      alpha: isGlow ? rand(0.22, 0.46) : rand(0.45, 0.85),
    };
  }
  if (type === "tet") {
    const roll = Math.random();
    const kind = roll < 0.3 ? "flower" : roll < 0.62 ? "petal" : "glow";
    return {
      x,
      y,
      r:
        kind === "flower"
          ? rand(5.5, 9)
          : kind === "petal"
            ? rand(4, 7.5)
            : rand(6, 14),
      vx: rand(-12, 16),
      vy: kind === "glow" ? rand(-24, -10) : rand(18, 38),
      rot: rand(0, 6.28),
      vr: rand(-1.5, 1.5),
      sway: rand(0, 6.28),
      kind,
      color:
        kind === "glow"
          ? pick(["#fde047", "#fbbf24", "#fb923c"])
          : pick(["#fde047", "#facc15", "#fef08a"]),
      alpha: kind === "glow" ? rand(0.28, 0.58) : rand(0.55, 0.92),
    };
  }
  if (type === "noel") {
    const roll = Math.random();
    const kind = roll < 0.34 ? "flake" : roll < 0.54 ? "glow" : "dot";
    return {
      x,
      y,
      r:
        kind === "flake"
          ? rand(5, 9.5)
          : kind === "glow"
            ? rand(7, 15)
            : rand(2, 5),
      vx: rand(-10, 14),
      vy: kind === "glow" ? rand(8, 18) : rand(22, 52),
      rot: rand(0, 6.28),
      vr: rand(-1.2, 1.2),
      sway: rand(0, 6.28),
      kind,
      color: kind === "glow" ? pick(["#fef08a", "#7dd3fc", "#ffffff"]) : "#ffffff",
      alpha: kind === "glow" ? rand(0.24, 0.54) : kind === "flake" ? rand(0.6, 0.94) : rand(0.4, 0.85),
    };
  }
  if (type === "autumn") {
    const isGlow = Math.random() < 0.28;
    return {
      x,
      y,
      r: isGlow ? rand(7, 15) : rand(6, 11),
      vx: isGlow ? rand(-6, 10) : rand(16, 38),
      vy: isGlow ? rand(-16, -6) : rand(24, 48),
      rot: rand(0, 6.28),
      vr: rand(-2.2, 2.2),
      sway: rand(0, 6.28),
      kind: isGlow ? "glow" : "leaf",
      color: isGlow
        ? pick(["#fde047", "#fdba74", "#fffbeb"])
        : pick(["#dc2626", "#ea580c", "#f59e0b", "#b91c1c"]),
      alpha: isGlow ? rand(0.24, 0.5) : rand(0.48, 0.82),
    };
  }
  if (type === "rain") {
    return {
      x,
      y,
      len: rand(14, 28),
      vx: -65,
      vy: rand(360, 560),
      alpha: rand(0.18, 0.38),
    };
  }
  if (type === "sunset") {
    return {
      x,
      y,
      r: rand(8, 20),
      vx: rand(-8, 12),
      vy: rand(-18, -7),
      sway: rand(0, 6.28),
      kind: "glow",
      color: pick(["#fde68a", "#fdba74", "#fda4af", "#ffffff"]),
      alpha: rand(0.24, 0.54),
    };
  }
  return {
    x,
    y,
    r: Math.random() < 0.45 ? rand(3, 6.5) : rand(8, 16),
    vx: rand(-8, 8),
    vy: rand(-24, -9),
    rot: rand(0, 6.28),
    vr: rand(-1.2, 1.2),
    sway: rand(0, 6.28),
    kind: Math.random() < 0.42 ? "star" : "glow",
    color: pick(["#d8b4fe", "#c084fc", "#fde047", "#7dd3fc"]),
    alpha: rand(0.32, 0.72),
  };
}

function tickAmbient(now) {
  if (!ambType || document.hidden || reducedMotion() || ambPaused) {
    ambRaf = 0;
    return;
  }
  const dt = Math.min(0.05, Math.max(0.004, (now - ambLast) / 1000));
  ambLast = now;
  ambCtx.clearRect(0, 0, ambW, ambH);

  for (let i = 0; i < ambItems.length; i++) {
    const p = ambItems[i];
    if (ambType === "rain") {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      ambCtx.strokeStyle = `rgba(186, 230, 253, ${p.alpha})`;
      ambCtx.lineWidth = 1.25;
      ambCtx.beginPath();
      ambCtx.moveTo(p.x, p.y);
      ambCtx.lineTo(p.x + p.vx * 0.04, p.y + p.len);
      ambCtx.stroke();
      if (p.y > ambH + 20) {
        if (Math.random() < 0.22 && ambRipples.length < 10) {
          ambRipples.push({
            x: rand(20, ambW - 20),
            y: rand(40, ambH - 40),
            r: 2,
            max: rand(18, 36),
            alpha: 0.34,
          });
        }
        ambItems[i] = makeAmbientItem("rain", false);
      }
      continue;
    }

    p.sway += dt * 1.8;
    p.x += (p.vx + Math.sin(p.sway) * 14) * dt;
    p.y += p.vy * dt;
    if (p.rot !== undefined) p.rot += (p.vr || 0) * dt;

    ambCtx.save();
    ambCtx.globalAlpha = p.alpha;
    ambCtx.fillStyle = p.color;
    ambCtx.strokeStyle = p.color;
    if (p.kind === "glow") {
      const sprite = getGlowSprite(p.color);
      const pulse = 0.65 + 0.35 * Math.sin(p.sway * 1.6);
      const d = p.r * 2;
      ambCtx.globalAlpha = p.alpha * pulse;
      ambCtx.drawImage(sprite, p.x - p.r, p.y - p.r, d, d);
    } else if (ambType === "tet" && p.kind === "flower") {
      drawBlossom(ambCtx, p.x, p.y, p.r, p.rot);
    } else if (
      (ambType === "sakura" && p.kind === "petal") ||
      (ambType === "tet" && p.kind === "petal")
    ) {
      drawPetal(ambCtx, p.x, p.y, p.r, p.rot);
    } else if (ambType === "autumn" && p.kind === "leaf") {
      drawLeaf(ambCtx, p.x, p.y, p.r, p.rot);
    } else if (ambType === "noel" && p.kind === "flake") {
      drawSnowflake(ambCtx, p.x, p.y, p.r, p.rot);
    } else if (ambType === "arcane" && p.kind === "star") {
      ambCtx.globalAlpha = p.alpha * (0.55 + 0.45 * Math.sin(p.sway * 2.5));
      drawStar(ambCtx, p.x, p.y, p.r, 4, p.rot);
    } else {
      ambCtx.beginPath();
      ambCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ambCtx.fill();
    }
    ambCtx.restore();

    if (p.y > ambH + 45 || p.y < -55 || p.x > ambW + 55 || p.x < -55) {
      ambItems[i] = makeAmbientItem(ambType, false);
    }
  }

  if (ambType === "rain" && ambRipples.length) {
    for (let i = ambRipples.length - 1; i >= 0; i--) {
      const rp = ambRipples[i];
      rp.r += dt * 36;
      rp.alpha -= dt * 0.42;
      if (rp.alpha <= 0 || rp.r > rp.max) {
        ambRipples.splice(i, 1);
        continue;
      }
      ambCtx.strokeStyle = `rgba(125, 211, 252, ${rp.alpha})`;
      ambCtx.lineWidth = 1.2;
      ambCtx.beginPath();
      ambCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ambCtx.stroke();
    }
  }

  ambRaf = requestAnimationFrame(tickAmbient);
}

let fxEnabled = true;

export function setFXEnabled(on) {
  fxEnabled = !!on;
  setAmbient(ambType);
}

export function setAmbient(type) {
  ambType = type || null;
  cancelAnimationFrame(ambRaf);
  ambRaf = 0;
  if (!ambType || !fxEnabled || reducedMotion()) {
    if (ambCtx) ambCtx.clearRect(0, 0, ambW, ambH);
    ambItems = [];
    ambRipples = [];
    return;
  }
  ensureAmbientCanvas();
  const mobile = innerWidth < 740;
  const count =
    ambType === "rain"
      ? mobile
        ? 48
        : 76
      : ambType === "classic"
        ? mobile
          ? 12
          : 18
        : ambType === "noel"
          ? mobile
            ? 32
            : 48
          : mobile
            ? 22
            : 36;
  ambItems = Array.from({ length: count }, () => makeAmbientItem(ambType, true));
  ambRipples = [];
  ambLast = performance.now();
  ambRaf = requestAnimationFrame(tickAmbient);
}

// ---------- 2. SSS Move Burst & Winning Beam Overlay Canvas ----------
let fxCanvas,
  fxCtx,
  fxParts = [],
  fxRings = [],
  fxBeams = [],
  fxFlashes = [],
  fxTimers = [],
  boardProjector = null,
  fxRaf = 0,
  fxW = 0,
  fxH = 0,
  fxLast = 0;

export function setBoardProjector(fn) {
  boardProjector = fn;
}

export function clearBoardFX() {
  for (const id of fxTimers) clearTimeout(id);
  fxTimers.length = 0;
  fxParts = fxParts.filter((p) => !p.world);
  fxRings = fxRings.filter((r) => !r.world);
  fxBeams = fxBeams.filter((b) => !b.world);
  fxFlashes = fxFlashes.filter((f) => !f.world);
  if (
    fxCtx &&
    !fxParts.length &&
    !fxRings.length &&
    !fxBeams.length &&
    !fxFlashes.length
  ) {
    fxCtx.clearRect(0, 0, fxW, fxH);
  }
}

function ensureFxCanvas() {
  if (fxCanvas) return;
  fxCanvas = document.createElement("canvas");
  fxCanvas.id = "game-fx";
  fxCanvas.setAttribute("aria-hidden", "true");
  document.body.append(fxCanvas);
  fxCtx = fxCanvas.getContext("2d");
  const resize = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    fxW = document.documentElement.clientWidth || innerWidth;
    fxH = document.documentElement.clientHeight || innerHeight;
    fxCanvas.width = Math.round(fxW * dpr);
    fxCanvas.height = Math.round(fxH * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener("resize", resize);
  window.visualViewport?.addEventListener("resize", resize);
  window.visualViewport?.addEventListener("scroll", resize);
}

function drawShape(ctx, shape, pt, scale) {
  const r = pt.r * scale;
  if (shape === "spark") {
    ctx.lineWidth = Math.max(1.6, r * 0.55);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineTo(pt.x - pt.vx * 0.036, pt.y - pt.vy * 0.036);
    ctx.stroke();
  } else if (shape === "star") drawStar(ctx, pt.x, pt.y, r, 4, pt.rot);
  else if (shape === "star5") drawStar(ctx, pt.x, pt.y, r, 5, pt.rot);
  else if (shape === "petal") drawPetal(ctx, pt.x, pt.y, r, pt.rot);
  else if (shape === "blossom") drawBlossom(ctx, pt.x, pt.y, r, pt.rot);
  else if (shape === "diamond") drawDiamond(ctx, pt.x, pt.y, r, pt.rot);
  else if (shape === "heart") drawHeart(ctx, pt.x, pt.y, r, pt.rot * 0.25);
  else if (shape === "coin") drawCoin(ctx, pt.x, pt.y, r, pt.rot);
  else if (shape === "leaf") drawLeaf(ctx, pt.x, pt.y, r, pt.rot);
  else if (shape === "flake") drawSnowflake(ctx, pt.x, pt.y, r, pt.rot);
  else if (shape === "bat") drawBat(ctx, pt.x, pt.y, r, pt.rot);
  else if (shape === "paw") drawPaw(ctx, pt.x, pt.y, r, pt.rot);
  else if (shape === "bubble") drawBubble(ctx, pt.x, pt.y, r);
  else if (shape === "crescent") drawCrescent(ctx, pt.x, pt.y, r, pt.rot);
  else if (shape === "feather") drawFeather(ctx, pt.x, pt.y, r, pt.rot);
  else if (shape === "sprinkle") drawSprinkle(ctx, pt.x, pt.y, r, pt.rot);
  else if (shape === "pixel") drawPixel(ctx, pt.x, pt.y, r);
  else {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function tickFx(now) {
  const dt = Math.min(0.05, Math.max(0.004, (now - fxLast) / 1000));
  fxLast = now;
  fxCtx.clearRect(0, 0, fxW, fxH);

  // Sample canvas offset & board clip rect once per frame so world-anchored FX stay 0px locked
  const fxRect = fxCanvas ? fxCanvas.getBoundingClientRect() : { left: 0, top: 0 };
  const ox = fxRect.left || 0;
  const oy = fxRect.top || 0;
  const proj = (wx, wy) => {
    const p = boardProjector(wx, wy);
    return { ...p, x: p.x - ox, y: p.y - oy };
  };
  const clipSample = boardProjector ? boardProjector(0, 0) : null;
  const clipRect = clipSample?.clip && clipSample.clip.width > 0 ? clipSample.clip : null;
  const withWorldClip = (isWorld, drawFn) => {
    fxCtx.save();
    if (isWorld && clipRect) {
      const pad = 12;
      fxCtx.beginPath();
      fxCtx.rect(
        clipRect.left - ox - pad,
        clipRect.top - oy - pad,
        clipRect.width + pad * 2,
        clipRect.height + pad * 2,
      );
      fxCtx.clip();
    }
    drawFn();
    fxCtx.restore();
  };

  // Soft radial micro-flashes on cell placement
  for (let i = fxFlashes.length - 1; i >= 0; i--) {
    const f = fxFlashes[i];
    f.t += dt;
    if (f.t >= f.dur) {
      fxFlashes.splice(i, 1);
      continue;
    }
    const pos = f.world && boardProjector ? proj(f.wx, f.wy) : { x: f.x - ox, y: f.y - oy, cell: 40 };
    const scale = f.world && pos.cell ? Math.max(0.72, Math.min(1.3, pos.cell / 40)) : 1;
    const p = f.t / f.dur;
    const rad = f.r * scale * (0.4 + p * 0.9);
    withWorldClip(f.world, () => {
      const grad = fxCtx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, rad);
      grad.addColorStop(0, f.color);
      grad.addColorStop(1, "transparent");
      fxCtx.globalAlpha = (1 - p) * 0.48;
      fxCtx.fillStyle = grad;
      fxCtx.beginPath();
      fxCtx.arc(pos.x, pos.y, rad, 0, Math.PI * 2);
      fxCtx.fill();
    });
  }

  // Winning 5-in-a-row stylized energy beams (live-projected every frame!)
  for (let i = fxBeams.length - 1; i >= 0; i--) {
    const b = fxBeams[i];
    b.t += dt;
    if (b.t >= b.dur) {
      fxBeams.splice(i, 1);
      continue;
    }
    const p1 = b.world && boardProjector ? proj(b.wx1, b.wy1) : { x: b.x1 - ox, y: b.y1 - oy, cell: 40 };
    const p2 = b.world && boardProjector ? proj(b.wx2, b.wy2) : { x: b.x2 - ox, y: b.y2 - oy, cell: 40 };
    const x1 = p1.x,
      y1 = p1.y,
      x2 = p2.x,
      y2 = p2.y;
    const scale = b.world && p1.cell ? Math.max(0.72, Math.min(1.3, p1.cell / 40)) : 1;
    const p = b.t / b.dur;
    const grow = Math.min(1, 1 - (1 - Math.min(1, p * 2.4)) ** 3);
    const alpha = p < 0.6 ? 1 : 1 - (p - 0.6) / 0.4;
    const ex = x1 + (x2 - x1) * grow,
      ey = y1 + (y2 - y1) * grow;

    withWorldClip(b.world, () => {
      fxCtx.lineCap = "round";
      fxCtx.lineJoin = "round";

      if (b.style === "lightning") {
        const segs = 9;
        const dx = ex - x1,
          dy = ey - y1;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len,
          ny = dx / len;
        const drawBolt = (width, color, a) => {
          fxCtx.globalAlpha = a;
          fxCtx.strokeStyle = color;
          fxCtx.lineWidth = width * scale;
          fxCtx.beginPath();
          fxCtx.moveTo(x1, y1);
          for (let s = 1; s < segs; s++) {
            const frac = s / segs;
            const jitter = Math.sin(s * 7.3 + p * 38) * 7.5 * scale;
            fxCtx.lineTo(x1 + dx * frac + nx * jitter, y1 + dy * frac + ny * jitter);
          }
          fxCtx.lineTo(ex, ey);
          fxCtx.stroke();
        };
        drawBolt(16, b.glow, alpha * 0.36);
        drawBolt(4.6, "#ffffff", alpha * 0.96);
      } else if (b.style === "rainbow") {
        const grad = fxCtx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, "#f472b6");
        grad.addColorStop(0.33, "#facc15");
        grad.addColorStop(0.66, "#34d399");
        grad.addColorStop(1, "#38bdf8");
        fxCtx.globalAlpha = alpha * 0.48;
        fxCtx.strokeStyle = grad;
        fxCtx.lineWidth = 20 * scale;
        fxCtx.beginPath();
        fxCtx.moveTo(x1, y1);
        fxCtx.lineTo(ex, ey);
        fxCtx.stroke();
        fxCtx.globalAlpha = alpha * 0.95;
        fxCtx.strokeStyle = "#ffffff";
        fxCtx.lineWidth = 4.6 * scale;
        fxCtx.stroke();
      } else {
        fxCtx.globalAlpha = alpha * 0.38;
        fxCtx.strokeStyle = b.glow;
        fxCtx.lineWidth = 18 * scale;
        fxCtx.beginPath();
        fxCtx.moveTo(x1, y1);
        fxCtx.lineTo(ex, ey);
        fxCtx.stroke();
        fxCtx.globalAlpha = alpha * 0.95;
        fxCtx.strokeStyle = b.color;
        fxCtx.lineWidth = 5 * scale;
        fxCtx.beginPath();
        fxCtx.moveTo(x1, y1);
        fxCtx.lineTo(ex, ey);
        fxCtx.stroke();
      }
    });
  }

  // Shockwave / Sigil / Hex / Pixel Square Rings (live-projected!)
  for (let i = fxRings.length - 1; i >= 0; i--) {
    const r = fxRings[i];
    r.t += dt;
    if (r.t >= r.dur) {
      fxRings.splice(i, 1);
      continue;
    }
    const pos = r.world && boardProjector ? proj(r.wx, r.wy) : { x: r.x - ox, y: r.y - oy, cell: 40 };
    const scale = r.world && pos.cell ? Math.max(0.72, Math.min(1.3, pos.cell / 40)) : 1;
    const p = r.t / r.dur;
    const ease = 1 - (1 - p) ** 3;
    const rad = (r.r0 + (r.r1 - r.r0) * ease) * scale;
    withWorldClip(r.world, () => {
      fxCtx.globalAlpha = (1 - p) * r.alpha;
      fxCtx.strokeStyle = r.color;
      fxCtx.lineWidth = Math.max(1.2, r.width * scale * (1 - p * 0.65));
      if (r.dash) fxCtx.setLineDash(r.dash);
      fxCtx.translate(pos.x, pos.y);
      if (r.spin) fxCtx.rotate(p * r.spin);
      if (r.poly === 6) {
        fxCtx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3;
          const px = Math.cos(a) * rad,
            py = Math.sin(a) * rad;
          if (k === 0) fxCtx.moveTo(px, py);
          else fxCtx.lineTo(px, py);
        }
        fxCtx.closePath();
        fxCtx.stroke();
      } else if (r.poly === 4) {
        fxCtx.strokeRect(-rad, -rad, rad * 2, rad * 2);
      } else {
        fxCtx.beginPath();
        fxCtx.arc(0, 0, rad, 0, Math.PI * 2);
        fxCtx.stroke();
      }
    });
  }

  // Burst Particles (world-anchored relative offsets follow pan/zoom smoothly!)
  for (let i = fxParts.length - 1; i >= 0; i--) {
    const pt = fxParts[i];
    pt.t += dt;
    if (pt.t >= pt.dur) {
      fxParts.splice(i, 1);
      continue;
    }
    const p = pt.t / pt.dur;
    const d = Math.pow(pt.drag ?? 0.93, dt * 60);
    pt.vx *= d;
    pt.vy = pt.vy * d + (pt.g || 0) * dt;
    let drawX, drawY, cellScale = 1;
    if (pt.world && boardProjector) {
      pt.ox += pt.vx * dt;
      pt.oy += pt.vy * dt;
      const anchor = proj(pt.wx, pt.wy);
      cellScale = anchor.cell ? Math.max(0.72, Math.min(1.3, anchor.cell / 40)) : 1;
      drawX = anchor.x + pt.ox * cellScale;
      drawY = anchor.y + pt.oy * cellScale;
    } else {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      drawX = pt.x - ox;
      drawY = pt.y - oy;
    }
    pt.rot += (pt.vr || 0) * dt;
    const alpha = Math.max(0, 1 - p ** 1.65);
    const scale = (1 - p * 0.3) * cellScale;

    withWorldClip(pt.world, () => {
      fxCtx.globalAlpha = alpha;
      fxCtx.fillStyle = pt.color;
      fxCtx.strokeStyle = pt.color;
      drawShape(fxCtx, pt.shape, { ...pt, x: drawX, y: drawY }, scale);
    });
  }

  if (fxParts.length || fxRings.length || fxBeams.length || fxFlashes.length) {
    fxRaf = requestAnimationFrame(tickFx);
  } else {
    fxRaf = 0;
  }
}

function kickFx() {
  if (fxRaf) return;
  fxLast = performance.now();
  fxRaf = requestAnimationFrame(tickFx);
}

const FX_PRESETS = {
  basic: {
    xColors: ["#3b82f6", "#93c5fd"],
    oColors: ["#f43f5e", "#fda4af"],
    ring: { width: 2.5, alpha: 0.55 },
    shapes: ["dot"],
    count: 6,
    speed: [45, 95],
    r: [2.2, 3.8],
    dur: [0.28, 0.42],
  },
  neon: {
    xColors: ["#00e5ff", "#80f8ff", "#3b82f6"],
    oColors: ["#ff3fa4", "#ff9cf5", "#a855f7"],
    ring: { width: 3.6, alpha: 0.92, dash: [8, 5], spin: 2.8, double: true },
    shapes: ["spark", "diamond"],
    count: 16,
    speed: [95, 205],
    r: [3.2, 5.5],
    dur: [0.34, 0.55],
    beam: "lightning",
  },
  arcane: {
    xColors: ["#fde047", "#60a5fa", "#fffbeb"],
    oColors: ["#e879f9", "#a855f7", "#fde047"],
    ring: { width: 3.2, alpha: 0.88, dash: [5, 5], spin: 3.4, double: true },
    shapes: ["star", "diamond"],
    count: 15,
    speed: [48, 120],
    g: -45,
    r: [4.2, 7.8],
    dur: [0.46, 0.75],
  },
  frost: {
    xColors: ["#e0f7ff", "#38bdf8", "#7dd3fc"],
    oColors: ["#f0f9ff", "#7dd3fc", "#0ea5e9"],
    ring: { width: 3.2, alpha: 0.9, poly: 6, spin: 1.1, double: true },
    shapes: ["flake", "diamond"],
    count: 14,
    speed: [60, 145],
    r: [4.2, 7.5],
    dur: [0.42, 0.68],
  },
  noel: {
    xColors: ["#ef4444", "#ffffff", "#fde047"],
    oColors: ["#facc15", "#ffffff", "#34d399"],
    ring: { width: 3.2, alpha: 0.85, dash: [6, 4], spin: 1.8, double: true },
    shapes: ["flake", "star5", "dot"],
    count: 15,
    speed: [55, 135],
    g: 45,
    r: [4.5, 7.8],
    dur: [0.48, 0.78],
    beam: "rainbow",
  },
  halloween: {
    xColors: ["#f97316", "#facc15", "#a855f7"],
    oColors: ["#c084fc", "#e0e7ff", "#f97316"],
    ring: { width: 3.5, alpha: 0.9, dash: [7, 4], spin: -2.6, double: true },
    shapes: ["bat", "star", "dot"],
    count: 15,
    speed: [65, 150],
    g: -38,
    r: [5, 8.5],
    dur: [0.48, 0.8],
  },
  tet: {
    xColors: ["#facc15", "#fde047", "#ef4444"],
    oColors: ["#ff7eb3", "#fbcfe8", "#fde047"],
    ring: { width: 3.2, alpha: 0.88, dash: [6, 4], spin: 2.2, double: true },
    shapes: ["blossom", "petal", "coin"],
    count: 15,
    speed: [58, 145],
    g: 95,
    r: [4.5, 7.8],
    dur: [0.48, 0.8],
  },
  midautumn: {
    xColors: ["#ef4444", "#fde047", "#fb923c"],
    oColors: ["#fef08a", "#e0e7ff", "#818cf8"],
    ring: { width: 3.2, alpha: 0.88, dash: [5, 5], spin: 2.4, double: true },
    shapes: ["star5", "crescent", "spark"],
    count: 15,
    speed: [55, 135],
    g: -35,
    r: [4.5, 7.5],
    dur: [0.48, 0.78],
  },
  paw: {
    xColors: ["#fb923c", "#fde047", "#fda4af"],
    oColors: ["#60a5fa", "#fbcfe8", "#fde047"],
    ring: { width: 3, alpha: 0.82 },
    shapes: ["paw", "heart", "star"],
    count: 13,
    speed: [50, 125],
    g: -30,
    r: [4.5, 7.5],
    dur: [0.46, 0.74],
    beam: "rainbow",
  },
  kawaii: {
    xColors: ["#4ade80", "#86efac", "#fde047"],
    oColors: ["#f472b6", "#fbcfe8", "#fde047"],
    ring: { width: 3, alpha: 0.82, double: true },
    shapes: ["heart", "star", "bubble"],
    count: 14,
    speed: [50, 125],
    g: -45,
    r: [4.2, 6.8],
    dur: [0.46, 0.75],
    beam: "rainbow",
  },
  water: {
    xColors: ["#4ade80", "#38bdf8", "#a7f3d0"],
    oColors: ["#fde047", "#38bdf8", "#fb923c"],
    ring: { width: 3, alpha: 0.82, double: true },
    shapes: ["bubble", "dot", "star"],
    count: 14,
    speed: [55, 130],
    g: -55,
    r: [4.2, 7.5],
    dur: [0.48, 0.8],
  },
  feather: {
    xColors: ["#f97316", "#fde047", "#fb7185"],
    oColors: ["#e0f2fe", "#ffffff", "#fde047"],
    ring: { width: 3, alpha: 0.82 },
    shapes: ["feather", "star", "spark"],
    count: 13,
    speed: [48, 120],
    g: 40,
    r: [4.8, 8],
    dur: [0.52, 0.84],
  },
  solar: {
    xColors: ["#fde047", "#fb923c", "#fffbeb"],
    oColors: ["#818cf8", "#e0e7ff", "#fde047"],
    ring: { width: 3.4, alpha: 0.9, dash: [8, 4], spin: 2.5, double: true },
    shapes: ["star", "crescent", "spark"],
    count: 16,
    speed: [62, 150],
    g: -30,
    r: [4.5, 7.8],
    dur: [0.45, 0.76],
  },
  flame: {
    xColors: ["#fef08a", "#fb923c", "#ef4444"],
    oColors: ["#e0f7ff", "#38bdf8", "#7dd3fc"],
    ring: { width: 4, alpha: 0.9, double: true },
    shapes: ["spark", "diamond", "flake"],
    count: 16,
    speed: [72, 168],
    g: -95,
    r: [3.8, 6.8],
    dur: [0.38, 0.68],
  },
  space: {
    xColors: ["#ef4444", "#fde047", "#38bdf8"],
    oColors: ["#4ade80", "#a5f3fc", "#fde047"],
    ring: { width: 3.4, alpha: 0.9, dash: [10, 5], spin: 3.2, double: true },
    shapes: ["star5", "spark", "bubble"],
    count: 16,
    speed: [80, 175],
    r: [3.8, 6.8],
    dur: [0.4, 0.7],
    beam: "lightning",
  },
  angel: {
    xColors: ["#fef08a", "#ffffff", "#7dd3fc"],
    oColors: ["#a855f7", "#ef4444", "#fde047"],
    ring: { width: 3.2, alpha: 0.88, double: true },
    shapes: ["feather", "star", "spark"],
    count: 15,
    speed: [58, 138],
    g: -45,
    r: [4.6, 8],
    dur: [0.48, 0.8],
  },
  knight: {
    xColors: ["#60a5fa", "#fde047", "#ffffff"],
    oColors: ["#a855f7", "#fde047", "#e879f9"],
    ring: { width: 3.5, alpha: 0.88, poly: 6, spin: 2, double: true },
    shapes: ["spark", "star", "diamond"],
    count: 15,
    speed: [75, 165],
    r: [4, 7],
    dur: [0.38, 0.66],
  },
  candy: {
    xColors: ["#facc15", "#ef4444", "#22c55e"],
    oColors: ["#f472b6", "#38bdf8", "#fde047", "#a3e635"],
    ring: { width: 3.2, alpha: 0.85, double: true },
    shapes: ["sprinkle", "star", "heart"],
    count: 16,
    speed: [55, 140],
    g: 85,
    r: [4.2, 7],
    dur: [0.46, 0.78],
    beam: "rainbow",
  },
  boba: {
    xColors: ["#78350f", "#d99b66", "#fde68a"],
    oColors: ["#4ade80", "#ffffff", "#f472b6"],
    ring: { width: 3, alpha: 0.82, double: true },
    shapes: ["dot", "bubble", "heart"],
    count: 15,
    speed: [52, 132],
    g: 95,
    r: [4, 7.2],
    dur: [0.46, 0.78],
    beam: "rainbow",
  },
  sakura: {
    xColors: ["#ff7eb3", "#ffb8d6", "#ffd6e8"],
    oColors: ["#ef4444", "#f97316", "#facc15"],
    ring: { width: 2.8, alpha: 0.78 },
    shapes: ["petal", "leaf"],
    count: 14,
    speed: [50, 125],
    g: 60,
    r: [5, 8.2],
    dur: [0.52, 0.86],
  },
  pixel: {
    xColors: ["#ef4444", "#fca5a5", "#fde047"],
    oColors: ["#22d3ee", "#a5f3fc", "#fde047"],
    ring: { width: 3.2, alpha: 0.92, poly: 4, double: true },
    shapes: ["pixel"],
    count: 16,
    speed: [85, 185],
    r: [3.6, 5.5],
    dur: [0.34, 0.58],
    beam: "lightning",
  },
};

const presetFor = (skinId) => {
  const skin = skinById(skinId);
  return FX_PRESETS[skin.fx] ?? FX_PRESETS.basic;
};

function spawnBurst(
  coordsObj,
  owner = 1,
  skinId = "basic",
  power = 1,
  isWorld = false,
) {
  if (!fxEnabled || reducedMotion()) return;
  ensureFxCanvas();
  const cfg = presetFor(skinId);
  const palette = owner === 1 ? cfg.xColors : cfg.oColors;
  const mainColor = palette[0];
  const anchor = isWorld
    ? { world: true, wx: coordsObj.wx, wy: coordsObj.wy }
    : { world: false, x: coordsObj.x, y: coordsObj.y };

  if (skinId !== "basic") {
    fxFlashes.push({
      ...anchor,
      r: 34 * power,
      color: mainColor,
      t: 0,
      dur: 0.28,
    });
  }

  fxRings.push({
    ...anchor,
    r0: 8 * power,
    r1: (skinId === "basic" ? 26 : 42) * power,
    t: 0,
    dur: skinId === "basic" ? 0.3 : 0.44,
    color: mainColor,
    ...cfg.ring,
  });

  if (cfg.ring.double) {
    fxRings.push({
      ...anchor,
      r0: 4,
      r1: 28 * power,
      t: 0,
      dur: 0.34,
      color: palette[1] || mainColor,
      width: 2.2,
      alpha: 0.72,
      poly: cfg.ring.poly,
      spin: -(cfg.ring.spin || 2),
    });
  }

  const count = Math.round(cfg.count * power);
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + rand(-0.3, 0.3);
    const spd = rand(cfg.speed[0], cfg.speed[1]) * power;
    let shape = cfg.shapes[i % cfg.shapes.length];
    if (skinId === "sakura") shape = owner === 1 ? "petal" : "leaf";
    if (skinId === "dragonice")
      shape = owner === 1 ? "spark" : i % 2 ? "flake" : "diamond";
    fxParts.push({
      ...anchor,
      ox: 0,
      oy: 0,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd - (cfg.g && cfg.g < 0 ? 28 : 0),
      g: cfg.g || 0,
      r: rand(cfg.r[0], cfg.r[1]) * Math.min(1.28, power),
      rot: rand(0, 6.28),
      vr: rand(-7.5, 7.5),
      color: pick(palette),
      shape,
      t: 0,
      dur: rand(cfg.dur[0], cfg.dur[1]),
      drag: skinId === "pixel" || skinId === "neon" ? 0.91 : 0.94,
    });
  }
  kickFx();
}

export function burstAt(x, y, owner = 1, skinId = "basic", power = 1) {
  spawnBurst({ x, y }, owner, skinId, power, false);
}

export function burstAtWorld(wx, wy, owner = 1, skinId = "basic", power = 1) {
  spawnBurst({ wx, wy }, owner, skinId, power, true);
}

export function celebrateLineWorld(worldCells, winner = 1, skinId = "basic") {
  if (!fxEnabled || reducedMotion() || !worldCells.length) return;
  ensureFxCanvas();
  const cfg = presetFor(skinId);
  const palette = winner === 1 ? cfg.xColors : cfg.oColors;
  if (worldCells.length >= 2) {
    const [wx1, wy1] = worldCells[0];
    const [wx2, wy2] = worldCells[worldCells.length - 1];
    fxBeams.push({
      world: true,
      wx1,
      wy1,
      wx2,
      wy2,
      color: "#ffffff",
      glow: palette[0],
      style: cfg.beam || "glow",
      t: 0,
      dur: 0.9,
    });
    kickFx();
  }
  worldCells.forEach(([wx, wy], idx) => {
    const tid = setTimeout(
      () => burstAtWorld(wx, wy, winner, skinId, 1.24),
      idx * 65,
    );
    fxTimers.push(tid);
  });
}

export function celebrateLine(points, winner = 1, skinId = "basic") {
  if (!fxEnabled || reducedMotion() || !points.length) return;
  ensureFxCanvas();
  const cfg = presetFor(skinId);
  const palette = winner === 1 ? cfg.xColors : cfg.oColors;
  if (points.length >= 2) {
    const a = points[0],
      b = points[points.length - 1];
    fxBeams.push({
      world: false,
      x1: a.x,
      y1: a.y,
      x2: b.x,
      y2: b.y,
      color: "#ffffff",
      glow: palette[0],
      style: cfg.beam || "glow",
      t: 0,
      dur: 0.78,
    });
    kickFx();
  }
  points.forEach((pt, idx) => {
    const tid = setTimeout(() => burstAt(pt.x, pt.y, winner, skinId, 1.24), idx * 65);
    fxTimers.push(tid);
  });
}

// ---------- 3. Result Dialog Bespoke Win & Lose VFX ----------
let resRaf = 0;

export function stopResultFX() {
  cancelAnimationFrame(resRaf);
  resRaf = 0;
}

export function startResultFX(container, win, skinId = "basic") {
  stopResultFX();
  if (!container || reducedMotion()) return;
  const canvas = document.createElement("canvas");
  canvas.className = "result-fx-canvas";
  container.replaceChildren(canvas);
  const ctx = canvas.getContext("2d");

  const dpr = Math.min(2, devicePixelRatio || 1);
  const w = container.clientWidth || 360;
  const h = container.clientHeight || 420;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const skin = skinById(skinId);
  const cfg = presetFor(skinId);
  const palette = win
    ? [...cfg.xColors, ...cfg.oColors]
    : skin.loseEffect === "spooky"
      ? ["#a855f7", "#6b21a8", "#f97316"]
      : skin.loseEffect === "glitch"
        ? ["#00e5ff", "#f43f9c", "#64748b"]
        : skin.loseEffect === "freeze"
          ? ["#bae6fd", "#e0f2fe", "#94a3b8"]
          : skin.loseEffect === "ash"
            ? ["#9ca3af", "#6b7280", "#fb923c"]
            : skin.loseEffect === "cloud"
              ? ["#60a5fa", "#93c5fd", "#bfdbfe"]
              : ["#94a3b8", "#cbd5e1", ...cfg.oColors.slice(0, 1)];

  const count = win ? 48 : 28;
  const items = [];
  const explosiveWin = [
    "neon",
    "flame",
    "tet",
    "halloween",
    "space",
    "pixel",
    "midautumn",
  ].includes(skin.fx);

  for (let i = 0; i < count; i++) {
    const winShape =
      skin.fx === "basic" ? "confetti" : cfg.shapes[i % cfg.shapes.length];
    const loseShape =
      skin.loseEffect === "spooky"
        ? "bat"
        : skin.loseEffect === "cloud"
          ? "drop"
          : skin.loseEffect === "freeze"
            ? "flake"
            : skin.loseEffect === "glitch"
              ? "pixel"
              : skin.loseEffect === "petals"
                ? "petal"
                : skin.loseEffect === "mist"
                  ? "star"
                  : "dot";

    if (win) {
      const ang = rand(-Math.PI * 0.9, -Math.PI * 0.1);
      const spd = rand(115, 270);
      items.push({
        x: explosiveWin ? w * rand(0.2, 0.8) : rand(0, w),
        y: explosiveWin ? h * rand(0.18, 0.45) : rand(-h * 0.65, -10),
        vx: explosiveWin ? Math.cos(ang) * spd : rand(-38, 38),
        vy: explosiveWin ? Math.sin(ang) * spd : rand(68, 155),
        g: explosiveWin ? 215 : 42,
        r: rand(4.8, 9.2),
        rot: rand(0, 6.28),
        vr: rand(-5, 5),
        color: pick(palette),
        shape: winShape,
        alpha: rand(0.76, 1),
      });
    } else {
      const rises = skin.loseEffect === "ash" || skin.loseEffect === "mist";
      items.push({
        x: rand(10, w - 10),
        y: rand(0, h),
        vx: rand(-16, 16),
        vy: rises
          ? rand(-32, -14)
          : skin.loseEffect === "cloud"
            ? rand(78, 128)
            : rand(18, 46),
        r: rand(4, 8),
        rot: rand(0, 6.28),
        vr: rand(-1.8, 1.8),
        sway: rand(0, 6.28),
        color: pick(palette),
        shape: loseShape,
        alpha: rand(0.35, 0.72),
      });
    }
  }

  let last = performance.now();
  const started = last;

  const tick = (now) => {
    if (!canvas.isConnected) {
      resRaf = 0;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.004, (now - last) / 1000));
    last = now;
    const elapsed = (now - started) / 1000;
    ctx.clearRect(0, 0, w, h);

    if (!win && skin.loseEffect === "glitch" && Math.sin(elapsed * 20) > 0.72) {
      ctx.fillStyle = "rgba(0, 229, 255, 0.12)";
      ctx.fillRect(0, rand(0, h), w, rand(2, 7));
      ctx.fillStyle = "rgba(244, 63, 156, 0.12)";
      ctx.fillRect(0, rand(0, h), w, rand(2, 6));
    }

    for (const p of items) {
      p.rot += p.vr * dt;
      if (win) {
        p.vy += p.g * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y > h + 22) {
          p.y = -14;
          p.x = rand(0, w);
          p.vy = rand(58, 135);
          p.vx = rand(-30, 30);
          p.g = 36;
        }
      } else {
        p.sway += dt * 1.7;
        p.x += (p.vx + Math.sin(p.sway) * 11) * dt;
        p.y += p.vy * dt;
        if (p.y > h + 15) {
          p.y = -12;
          p.x = rand(10, w - 10);
        } else if (p.y < -15) {
          p.y = h + 12;
          p.x = rand(10, w - 10);
        }
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.strokeStyle = p.color;
      if (p.shape === "confetti") {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillRect(-p.r * 0.42, -p.r * 0.72, p.r * 0.84, p.r * 1.44);
      } else if (p.shape === "drop") {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - p.r);
        ctx.quadraticCurveTo(p.x + p.r * 0.7, p.y + p.r * 0.2, p.x, p.y + p.r);
        ctx.quadraticCurveTo(p.x - p.r * 0.7, p.y + p.r * 0.2, p.x, p.y - p.r);
        ctx.fill();
      } else {
        drawShape(ctx, p.shape, p, 1);
      }
      ctx.restore();
    }

    if (elapsed < (win ? 7.5 : 5.5)) {
      resRaf = requestAnimationFrame(tick);
    } else {
      resRaf = 0;
    }
  };
  resRaf = requestAnimationFrame(tick);
}

// ---------- 4. Skin-Flavored WebAudio Synth ----------
export function playSkinSound(
  audio,
  kind,
  owner = 1,
  skinId = "basic",
  volScale = 1,
) {
  if (!audio || volScale <= 0.001) return;
  try {
    const skin = skinById(skinId);
    const style = skin.sound?.style || "basic";
    const t = audio.currentTime;
    const tone = (freq, endFreq, dur, wave = "sine", vol = 0.08, delay = 0) => {
      const scaled = Math.max(0.0005, vol * volScale);
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, t + delay);
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, endFreq),
        t + delay + dur * 0.82,
      );
      gain.gain.setValueAtTime(0.0001, t + delay);
      gain.gain.linearRampToValueAtTime(scaled, t + delay + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
      osc.connect(gain).connect(audio.destination);
      osc.start(t + delay);
      osc.stop(t + delay + dur + 0.02);
    };

    if (kind === "lose") {
      if (style === "pixel") {
        // Classic 8-bit descending Game Over arpeggio
        tone(523, 520, 0.12, "square", 0.045, 0);
        tone(466, 463, 0.12, "square", 0.045, 0.12);
        tone(392, 390, 0.12, "square", 0.045, 0.24);
        tone(311, 261, 0.34, "square", 0.045, 0.36);
      } else if (style === "spooky") {
        tone(620, 290, 0.38, "sine", 0.07, 0);
        tone(460, 210, 0.42, "triangle", 0.05, 0.12);
      } else if (style === "neon") {
        tone(520, 140, 0.24, "sawtooth", 0.05, 0);
        tone(340, 95, 0.3, "triangle", 0.055, 0.14);
      } else if (style === "bubbly" || style === "bubble") {
        tone(523, 466, 0.15, "sine", 0.07, 0);
        tone(440, 330, 0.28, "sine", 0.07, 0.14);
      } else {
        tone(440, 330, 0.22, "triangle", 0.055, 0);
        tone(330, 220, 0.32, "sine", 0.055, 0.15);
      }
      return;
    }

    const base = owner === 1 ? skin.sound.x : skin.sound.o;
    if (style === "pixel") {
      tone(base, base * 1.01, 0.06, "square", 0.045, 0);
      tone(base * 1.5, base * 1.52, 0.09, "square", 0.04, 0.045);
    } else if (style === "spooky") {
      tone(base * 0.9, base * 1.35, 0.16, "sine", 0.07, 0);
      tone(base * 1.3, base * 0.72, 0.18, "triangle", 0.045, 0.05);
    } else if (style === "jingle") {
      tone(base, base * 1.01, 0.16, "sine", 0.06, 0);
      tone(base * 1.25, base * 1.26, 0.18, "sine", 0.05, 0.035);
      tone(base * 1.5, base * 1.51, 0.2, "sine", 0.04, 0.07);
    } else if (style === "bubble") {
      tone(base * 0.65, base * 1.48, 0.13, "sine", 0.085, 0);
    } else if (style === "bubbly") {
      tone(base * 0.86, base * 1.28, 0.11, "sine", 0.08, 0);
      tone(base * 1.26, base * 1.42, 0.1, "sine", 0.05, 0.045);
    } else if (style === "neon") {
      tone(base * 1.15, base * 0.45, 0.13, "triangle", 0.075);
      tone(base * 1.8, base * 0.9, 0.08, "sine", 0.04, 0.02);
    } else if (style === "arcane") {
      tone(base, base * 1.25, 0.22, "sine", 0.065);
      tone(base * 1.5, base * 1.52, 0.24, "sine", 0.045, 0.03);
    } else if (style === "frost") {
      tone(base, base * 1.02, 0.2, "sine", 0.06);
      tone(base * 2, base * 1.98, 0.16, "sine", 0.035, 0.015);
    } else if (style === "flame") {
      tone(base, base * 0.4, 0.16, "sawtooth", 0.045);
      tone(base * 1.4, base * 0.55, 0.13, "triangle", 0.06);
    } else if (style === "tet") {
      tone(base, base * 0.96, 0.16, "triangle", 0.075);
      tone(base * 1.5, base * 1.48, 0.18, "sine", 0.045, 0.03);
    } else if (style === "koto") {
      tone(base, base * 0.94, 0.2, "triangle", 0.065);
      tone(base * 1.25, base * 1.2, 0.16, "sine", 0.035, 0.02);
    } else {
      tone(base, base * 0.5, 0.14, "sine", 0.095);
    }
  } catch {}
}
