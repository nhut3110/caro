import { skinById } from "./cosmetics.js";

const reducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ---------- Shape Drawing Helpers ----------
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
  ctx.lineWidth = Math.max(1, r * 0.22);
  ctx.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-r, 0);
    ctx.lineTo(r, 0);
    ctx.stroke();
    ctx.rotate(Math.PI / 3);
  }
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

// ---------- 1. Ambient Theme Canvas ----------
let ambCanvas,
  ambCtx,
  ambType = null,
  ambItems = [],
  ambRipples = [],
  ambRaf = 0,
  ambW = 0,
  ambH = 0,
  ambLast = 0;

function ensureAmbientCanvas() {
  if (ambCanvas) return;
  ambCanvas = document.createElement("canvas");
  ambCanvas.id = "ambient-fx";
  ambCanvas.setAttribute("aria-hidden", "true");
  document.body.prepend(ambCanvas);
  ambCtx = ambCanvas.getContext("2d");
  const resize = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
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

function makeAmbientItem(type, randomY = true) {
  const x = rand(-20, ambW + 20);
  const y = randomY
    ? rand(-20, ambH + 20)
    : type === "arcane" || type === "sunset"
      ? ambH + rand(10, 40)
      : rand(-40, -10);
  if (type === "sakura") {
    return {
      x,
      y,
      r: rand(5, 10),
      vx: rand(14, 34),
      vy: rand(22, 46),
      rot: rand(0, 6.28),
      vr: rand(-1.8, 1.8),
      sway: rand(0, 6.28),
      color: pick(["#ff9ec4", "#ffb8d6", "#ffd6e8", "#ff7eb3"]),
      alpha: rand(0.45, 0.85),
    };
  }
  if (type === "tet") {
    const isBlossom = Math.random() < 0.65;
    return {
      x,
      y,
      r: isBlossom ? rand(4.5, 8.5) : rand(2, 4),
      vx: rand(-12, 16),
      vy: isBlossom ? rand(18, 36) : rand(-24, -10),
      rot: rand(0, 6.28),
      vr: rand(-1.4, 1.4),
      sway: rand(0, 6.28),
      kind: isBlossom ? "petal" : "orb",
      color: isBlossom
        ? pick(["#fde047", "#facc15", "#fef08a"])
        : pick(["#ff6b6b", "#fbbf24", "#fde68a"]),
      alpha: rand(0.5, 0.9),
    };
  }
  if (type === "noel") {
    const isStar = Math.random() < 0.25;
    return {
      x,
      y,
      r: isStar ? rand(4, 7) : rand(2, 5.5),
      vx: rand(-10, 14),
      vy: rand(20, 48),
      rot: rand(0, 6.28),
      vr: rand(-1, 1),
      sway: rand(0, 6.28),
      kind: isStar ? "flake" : "dot",
      color: Math.random() < 0.18 ? "#fde68a" : "#ffffff",
      alpha: rand(0.42, 0.88),
    };
  }
  if (type === "autumn") {
    return {
      x,
      y,
      r: rand(6, 11),
      vx: rand(16, 38),
      vy: rand(24, 48),
      rot: rand(0, 6.28),
      vr: rand(-2.2, 2.2),
      sway: rand(0, 6.28),
      color: pick(["#dc2626", "#ea580c", "#f59e0b", "#b91c1c"]),
      alpha: rand(0.48, 0.82),
    };
  }
  if (type === "rain") {
    return {
      x,
      y,
      len: rand(14, 28),
      vx: -65,
      vy: rand(360, 560),
      alpha: rand(0.16, 0.36),
    };
  }
  if (type === "sunset") {
    return {
      x,
      y,
      r: rand(3, 14),
      vx: rand(-8, 12),
      vy: rand(-18, -7),
      sway: rand(0, 6.28),
      color: pick(["#fde68a", "#fdba74", "#fda4af", "#ffffff"]),
      alpha: rand(0.18, 0.45),
    };
  }
  // arcane
  return {
    x,
    y,
    r: rand(2, 6.5),
    vx: rand(-8, 8),
    vy: rand(-26, -10),
    rot: rand(0, 6.28),
    vr: rand(-1.2, 1.2),
    sway: rand(0, 6.28),
    kind: Math.random() < 0.45 ? "star" : "orb",
    color: pick(["#d8b4fe", "#c084fc", "#fde047", "#7dd3fc"]),
    alpha: rand(0.35, 0.82),
  };
}

function tickAmbient(now) {
  if (!ambType || document.hidden || reducedMotion()) {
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
    if (ambType === "sakura" || (ambType === "tet" && p.kind === "petal")) {
      drawPetal(ambCtx, p.x, p.y, p.r, p.rot);
    } else if (ambType === "autumn") {
      drawLeaf(ambCtx, p.x, p.y, p.r, p.rot);
    } else if (ambType === "noel" && p.kind === "flake") {
      drawSnowflake(ambCtx, p.x, p.y, p.r, p.rot);
    } else if (ambType === "arcane" && p.kind === "star") {
      ambCtx.globalAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.sway * 2.2));
      drawStar(ambCtx, p.x, p.y, p.r, 4, p.rot);
    } else {
      ambCtx.beginPath();
      ambCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ambCtx.fill();
    }
    ambCtx.restore();

    const out =
      p.y > ambH + 45 ||
      p.y < -55 ||
      p.x > ambW + 55 ||
      p.x < -55;
    if (out) {
      ambItems[i] = makeAmbientItem(ambType, false);
    }
  }

  // Soft rain ripples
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

export function setAmbient(type) {
  ambType = type || null;
  cancelAnimationFrame(ambRaf);
  ambRaf = 0;
  if (!ambType || reducedMotion()) {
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
        ? 44
        : 68
      : mobile
        ? 24
        : 38;
  ambItems = Array.from({ length: count }, () => makeAmbientItem(ambType, true));
  ambRipples = [];
  ambLast = performance.now();
  ambRaf = requestAnimationFrame(tickAmbient);
}

// ---------- 2. Move Burst & Winning Beam Overlay Canvas ----------
let fxCanvas,
  fxCtx,
  fxParts = [],
  fxRings = [],
  fxBeams = [],
  fxRaf = 0,
  fxW = 0,
  fxH = 0,
  fxLast = 0;

function ensureFxCanvas() {
  if (fxCanvas) return;
  fxCanvas = document.createElement("canvas");
  fxCanvas.id = "game-fx";
  fxCanvas.setAttribute("aria-hidden", "true");
  document.body.append(fxCanvas);
  fxCtx = fxCanvas.getContext("2d");
  const resize = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    fxW = innerWidth;
    fxH = innerHeight;
    fxCanvas.width = Math.round(fxW * dpr);
    fxCanvas.height = Math.round(fxH * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener("resize", resize);
}

function tickFx(now) {
  const dt = Math.min(0.05, Math.max(0.004, (now - fxLast) / 1000));
  fxLast = now;
  fxCtx.clearRect(0, 0, fxW, fxH);

  for (let i = fxBeams.length - 1; i >= 0; i--) {
    const b = fxBeams[i];
    b.t += dt;
    if (b.t >= b.dur) {
      fxBeams.splice(i, 1);
      continue;
    }
    const p = b.t / b.dur;
    const grow = Math.min(1, p * 2.4);
    const alpha = p < 0.55 ? 1 : 1 - (p - 0.55) / 0.45;
    const ex = b.x1 + (b.x2 - b.x1) * grow,
      ey = b.y1 + (b.y2 - b.y1) * grow;
    fxCtx.save();
    fxCtx.lineCap = "round";
    fxCtx.globalAlpha = alpha * 0.35;
    fxCtx.strokeStyle = b.glow;
    fxCtx.lineWidth = 18;
    fxCtx.beginPath();
    fxCtx.moveTo(b.x1, b.y1);
    fxCtx.lineTo(ex, ey);
    fxCtx.stroke();
    fxCtx.globalAlpha = alpha * 0.95;
    fxCtx.strokeStyle = b.color;
    fxCtx.lineWidth = 5;
    fxCtx.beginPath();
    fxCtx.moveTo(b.x1, b.y1);
    fxCtx.lineTo(ex, ey);
    fxCtx.stroke();
    fxCtx.restore();
  }

  for (let i = fxRings.length - 1; i >= 0; i--) {
    const r = fxRings[i];
    r.t += dt;
    if (r.t >= r.dur) {
      fxRings.splice(i, 1);
      continue;
    }
    const p = r.t / r.dur;
    const ease = 1 - (1 - p) ** 3;
    const rad = r.r0 + (r.r1 - r.r0) * ease;
    fxCtx.save();
    fxCtx.globalAlpha = (1 - p) * r.alpha;
    fxCtx.strokeStyle = r.color;
    fxCtx.lineWidth = Math.max(1, r.width * (1 - p * 0.65));
    if (r.dash) fxCtx.setLineDash(r.dash);
    fxCtx.translate(r.x, r.y);
    if (r.spin) fxCtx.rotate(p * r.spin);
    if (r.hex) {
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
    } else {
      fxCtx.beginPath();
      fxCtx.arc(0, 0, rad, 0, Math.PI * 2);
      fxCtx.stroke();
    }
    fxCtx.restore();
  }

  for (let i = fxParts.length - 1; i >= 0; i--) {
    const pt = fxParts[i];
    pt.t += dt;
    if (pt.t >= pt.dur) {
      fxParts.splice(i, 1);
      continue;
    }
    const p = pt.t / pt.dur;
    pt.vx *= Math.pow(pt.drag ?? 0.94, dt * 60);
    pt.vy = pt.vy * Math.pow(pt.drag ?? 0.94, dt * 60) + (pt.g || 0) * dt;
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.rot += (pt.vr || 0) * dt;
    const alpha = Math.max(0, 1 - p ** 1.6);
    const scale = 1 - p * 0.35;

    fxCtx.save();
    fxCtx.globalAlpha = alpha;
    fxCtx.fillStyle = pt.color;
    fxCtx.strokeStyle = pt.color;
    if (pt.shape === "spark") {
      fxCtx.lineWidth = Math.max(1.5, pt.r * 0.55);
      fxCtx.lineCap = "round";
      fxCtx.beginPath();
      fxCtx.moveTo(pt.x, pt.y);
      fxCtx.lineTo(pt.x - pt.vx * 0.032, pt.y - pt.vy * 0.032);
      fxCtx.stroke();
    } else if (pt.shape === "star") {
      drawStar(fxCtx, pt.x, pt.y, pt.r * scale, 4, pt.rot);
    } else if (pt.shape === "petal") {
      drawPetal(fxCtx, pt.x, pt.y, pt.r * scale, pt.rot);
    } else if (pt.shape === "diamond") {
      drawDiamond(fxCtx, pt.x, pt.y, pt.r * scale, pt.rot);
    } else if (pt.shape === "heart") {
      drawHeart(fxCtx, pt.x, pt.y, pt.r * scale, pt.rot);
    } else if (pt.shape === "coin") {
      drawCoin(fxCtx, pt.x, pt.y, pt.r * scale, pt.rot);
    } else if (pt.shape === "ring") {
      fxCtx.lineWidth = 1.6;
      fxCtx.beginPath();
      fxCtx.arc(pt.x, pt.y, pt.r * scale, 0, Math.PI * 2);
      fxCtx.stroke();
    } else {
      fxCtx.beginPath();
      fxCtx.arc(pt.x, pt.y, pt.r * scale, 0, Math.PI * 2);
      fxCtx.fill();
    }
    fxCtx.restore();
  }

  if (fxParts.length || fxRings.length || fxBeams.length) {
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

const BURST_PRESETS = {
  basic: {
    xColors: ["#3b82f6", "#93c5fd"],
    oColors: ["#f43f5e", "#fda4af"],
    ring: (c) => ({ color: c, width: 2.5, alpha: 0.55 }),
    count: 6,
    shape: "dot",
    speed: [45, 95],
    r: [2.2, 3.8],
    dur: [0.28, 0.42],
  },
  neon: {
    xColors: ["#00e5ff", "#80f8ff", "#3b82f6"],
    oColors: ["#ff3fa4", "#ff9cf5", "#a855f7"],
    ring: (c) => ({ color: c, width: 3.5, alpha: 0.9, dash: [8, 5], spin: 2.5 }),
    count: 14,
    shape: "spark",
    speed: [95, 195],
    r: [3.2, 5.2],
    dur: [0.32, 0.52],
  },
  arcane: {
    xColors: ["#fde047", "#60a5fa", "#fffbeb"],
    oColors: ["#e879f9", "#a855f7", "#fde047"],
    ring: (c) => ({ color: c, width: 3, alpha: 0.85, dash: [5, 5], spin: 3.2 }),
    count: 13,
    shape: "star",
    speed: [45, 115],
    g: -40,
    r: [4, 7.5],
    dur: [0.45, 0.72],
  },
  sakura: {
    xColors: ["#ff9ec4", "#60a5fa", "#ffd6e8"],
    oColors: ["#ff7eb3", "#ffb8d6", "#fff0f6"],
    ring: (c) => ({ color: c, width: 2.5, alpha: 0.72 }),
    count: 11,
    shape: "petal",
    speed: [45, 110],
    g: 65,
    r: [4.5, 7.5],
    dur: [0.5, 0.82],
  },
  frost: {
    xColors: ["#e0f7ff", "#38bdf8", "#7dd3fc"],
    oColors: ["#f0f9ff", "#7dd3fc", "#0ea5e9"],
    ring: (c) => ({ color: c, width: 3, alpha: 0.88, hex: true, spin: 0.9 }),
    count: 12,
    shape: "diamond",
    speed: [65, 145],
    r: [3.8, 7],
    dur: [0.38, 0.62],
  },
  flame: {
    xColors: ["#fef08a", "#fb923c", "#ef4444"],
    oColors: ["#fde047", "#f97316", "#dc2626"],
    ring: (c) => ({ color: c, width: 4, alpha: 0.88 }),
    count: 15,
    shape: "spark",
    speed: [70, 160],
    g: -115,
    r: [3.2, 5.8],
    dur: [0.36, 0.65],
  },
  tet: {
    xColors: ["#fde047", "#ef4444", "#facc15"],
    oColors: ["#facc15", "#fef08a", "#dc2626"],
    ring: (c) => ({ color: c, width: 3.2, alpha: 0.85, dash: [6, 4], spin: 2 }),
    count: 12,
    shape: "coin",
    speed: [60, 145],
    g: 130,
    r: [4.2, 6.5],
    dur: [0.46, 0.76],
  },
  kawaii: {
    xColors: ["#60a5fa", "#fde047", "#a5f3fc"],
    oColors: ["#f472b6", "#fbcfe8", "#fde047"],
    ring: (c) => ({ color: c, width: 3, alpha: 0.78 }),
    count: 12,
    shape: "heart",
    speed: [48, 118],
    g: -45,
    r: [3.8, 6.2],
    dur: [0.44, 0.72],
  },
};

export function burstAt(x, y, owner = 1, skinId = "basic", power = 1) {
  if (reducedMotion()) return;
  ensureFxCanvas();
  const cfg = BURST_PRESETS[skinId] ?? BURST_PRESETS.basic;
  const palette = owner === 1 ? cfg.xColors : cfg.oColors;
  const mainColor = palette[0];
  const rCfg = cfg.ring(mainColor);

  fxRings.push({
    x,
    y,
    r0: 8 * power,
    r1: (skinId === "basic" ? 28 : 42) * power,
    t: 0,
    dur: skinId === "basic" ? 0.3 : 0.44,
    ...rCfg,
  });

  if (skinId === "neon" || skinId === "arcane" || skinId === "flame") {
    fxRings.push({
      x,
      y,
      r0: 4,
      r1: 28 * power,
      t: 0,
      dur: 0.34,
      color: palette[1] || mainColor,
      width: 2,
      alpha: 0.7,
      spin: -2.4,
    });
  }

  const count = Math.round(cfg.count * power);
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + rand(-0.32, 0.32);
    const spd = rand(cfg.speed[0], cfg.speed[1]) * power;
    let shape = cfg.shape;
    if (skinId === "kawaii" && i % 3 === 0) shape = "star";
    if (skinId === "kawaii" && i % 4 === 0) shape = "ring";
    if (skinId === "tet" && i % 2 === 0) shape = "spark";
    fxParts.push({
      x,
      y,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd - (cfg.g && cfg.g < 0 ? 25 : 0),
      g: cfg.g || 0,
      r: rand(cfg.r[0], cfg.r[1]) * Math.min(1.3, power),
      rot: rand(0, 6.28),
      vr: rand(-7, 7),
      color: pick(palette),
      shape,
      t: 0,
      dur: rand(cfg.dur[0], cfg.dur[1]),
      drag: skinId === "neon" ? 0.91 : 0.94,
    });
  }
  kickFx();
}

export function celebrateLine(points, winner = 1, skinId = "basic") {
  if (reducedMotion() || !points.length) return;
  ensureFxCanvas();
  const cfg = BURST_PRESETS[skinId] ?? BURST_PRESETS.basic;
  const palette = winner === 1 ? cfg.xColors : cfg.oColors;
  if (points.length >= 2) {
    const a = points[0],
      b = points[points.length - 1];
    fxBeams.push({
      x1: a.x,
      y1: a.y,
      x2: b.x,
      y2: b.y,
      color: "#ffffff",
      glow: palette[0],
      t: 0,
      dur: 0.68,
    });
    kickFx();
  }
  points.forEach((pt, idx) => {
    setTimeout(() => burstAt(pt.x, pt.y, winner, skinId, 1.25), idx * 75);
  });
}

// ---------- 3. Result Dialog Win & Lose Bespoke VFX ----------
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

  const items = [];
  const winPalettes = {
    basic: ["#ffba18", "#2f8aff", "#16c8a5", "#ff6562", "#9664f6"],
    neon: ["#00e5ff", "#ff3fa4", "#a855f7", "#80f8ff", "#fef08a"],
    arcane: ["#fde047", "#c084fc", "#818cf8", "#f0abfc", "#fffbeb"],
    sakura: ["#ff7eb3", "#ffb3d1", "#ffd6e8", "#ffe4f0", "#fde047"],
    frost: ["#e0f7ff", "#7dd3fc", "#38bdf8", "#ffffff", "#bae6fd"],
    flame: ["#fef08a", "#fb923c", "#f97316", "#ef4444", "#fffbeb"],
    tet: ["#facc15", "#ef4444", "#fde047", "#fb923c", "#dc2626"],
    kawaii: ["#f472b6", "#60a5fa", "#fde047", "#34d399", "#c084fc"],
  };
  const losePalettes = {
    basic: ["#94a3b8", "#cbd5e1", "#93c5fd"],
    neon: ["#00e5ff", "#f43f9c", "#64748b"],
    arcane: ["#a855f7", "#6d28d9", "#c4b5fd"],
    sakura: ["#f9a8d4", "#fbcfe8", "#cbd5e1"],
    frost: ["#bae6fd", "#e0f2fe", "#94a3b8"],
    flame: ["#9ca3af", "#6b7280", "#fb923c"],
    tet: ["#ef4444", "#f59e0b", "#fca5a5"],
    kawaii: ["#60a5fa", "#93c5fd", "#bfdbfe"],
  };
  const palette = (win ? winPalettes : losePalettes)[skinId] ?? winPalettes.basic;

  const count = win ? 44 : 26;
  for (let i = 0; i < count; i++) {
    if (win) {
      const burst = skinId === "flame" || skinId === "tet" || skinId === "neon";
      const ang = rand(-Math.PI * 0.9, -Math.PI * 0.1);
      const spd = rand(110, 260);
      items.push({
        x: burst ? w * rand(0.25, 0.75) : rand(0, w),
        y: burst ? h * rand(0.2, 0.45) : rand(-h * 0.6, -10),
        vx: burst ? Math.cos(ang) * spd : rand(-36, 36),
        vy: burst ? Math.sin(ang) * spd : rand(65, 150),
        g: burst ? 210 : 45,
        r: rand(4.5, 9),
        rot: rand(0, 6.28),
        vr: rand(-5, 5),
        color: pick(palette),
        alpha: rand(0.75, 1),
      });
    } else {
      const rises = skinId === "flame" || skinId === "arcane";
      items.push({
        x: rand(10, w - 10),
        y: rand(0, h),
        vx: rand(-14, 14),
        vy: rises ? rand(-32, -14) : skinId === "kawaii" ? rand(75, 120) : rand(18, 42),
        r: rand(3.5, 7.5),
        rot: rand(0, 6.28),
        vr: rand(-1.5, 1.5),
        sway: rand(0, 6.28),
        color: pick(palette),
        alpha: rand(0.32, 0.68),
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

    // Subtle glitch scanlines on Neon lose
    if (!win && skinId === "neon" && Math.sin(elapsed * 19) > 0.78) {
      ctx.fillStyle = "rgba(0, 229, 255, 0.1)";
      ctx.fillRect(0, rand(0, h), w, rand(2, 6));
      ctx.fillStyle = "rgba(244, 63, 156, 0.1)";
      ctx.fillRect(0, rand(0, h), w, rand(2, 5));
    }

    for (const p of items) {
      p.rot += p.vr * dt;
      if (win) {
        p.vy += p.g * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y > h + 20) {
          p.y = -14;
          p.x = rand(0, w);
          p.vy = rand(55, 130);
          p.vx = rand(-28, 28);
          p.g = 35;
        }
      } else {
        p.sway += dt * 1.6;
        p.x += (p.vx + Math.sin(p.sway) * 10) * dt;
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

      if (skinId === "sakura") {
        drawPetal(ctx, p.x, p.y, p.r, p.rot);
      } else if (skinId === "frost") {
        if (win) drawSnowflake(ctx, p.x, p.y, p.r, p.rot);
        else drawDiamond(ctx, p.x, p.y, p.r * 0.75, p.rot);
      } else if (skinId === "arcane") {
        drawStar(ctx, p.x, p.y, p.r, 4, p.rot);
      } else if (skinId === "kawaii") {
        if (win) drawHeart(ctx, p.x, p.y, p.r * 0.75, p.rot * 0.25);
        else {
          // Cute raindrop
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - p.r);
          ctx.quadraticCurveTo(p.x + p.r * 0.7, p.y + p.r * 0.2, p.x, p.y + p.r);
          ctx.quadraticCurveTo(p.x - p.r * 0.7, p.y + p.r * 0.2, p.x, p.y - p.r);
          ctx.fill();
        }
      } else if (skinId === "tet" && win) {
        drawCoin(ctx, p.x, p.y, p.r * 0.85, p.rot);
      } else if (skinId === "neon") {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillRect(-p.r, -1.6, p.r * 2, 3.2);
      } else if (skinId === "flame") {
        if (win) drawDiamond(ctx, p.x, p.y, p.r * 0.8, p.rot);
        else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Classic confetti strip or soft dot
        if (win) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillRect(-p.r * 0.4, -p.r * 0.7, p.r * 0.8, p.r * 1.4);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    if (elapsed < (win ? 7 : 5)) {
      resRaf = requestAnimationFrame(tick);
    } else {
      resRaf = 0;
    }
  };
  resRaf = requestAnimationFrame(tick);
}

// ---------- 4. Skin-Flavored WebAudio Synth ----------
export function playSkinSound(audio, kind, owner = 1, skinId = "basic") {
  if (!audio) return;
  try {
    const skin = skinById(skinId);
    const t = audio.currentTime;
    const tone = (freq, endFreq, dur, wave = "sine", vol = 0.085, delay = 0) => {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, t + delay);
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, endFreq),
        t + delay + dur * 0.8,
      );
      gain.gain.setValueAtTime(0.0001, t + delay);
      gain.gain.linearRampToValueAtTime(vol, t + delay + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
      osc.connect(gain).connect(audio.destination);
      osc.start(t + delay);
      osc.stop(t + delay + dur + 0.02);
    };

    if (kind === "lose") {
      if (skinId === "neon") {
        tone(520, 140, 0.24, "sawtooth", 0.05, 0);
        tone(340, 95, 0.3, "triangle", 0.055, 0.14);
      } else if (skinId === "kawaii") {
        tone(523, 466, 0.16, "sine", 0.07, 0);
        tone(440, 349, 0.28, "sine", 0.07, 0.14);
      } else if (skinId === "frost" || skinId === "arcane") {
        tone(587, 440, 0.35, "sine", 0.06, 0);
        tone(440, 329, 0.45, "sine", 0.05, 0.16);
      } else {
        tone(420, 310, 0.22, "triangle", 0.055, 0);
        tone(330, 220, 0.32, "sine", 0.055, 0.14);
      }
      return;
    }

    // Move placement sound tailored per skin
    const base = owner === 1 ? skin.sound.x : skin.sound.o;
    if (skinId === "neon") {
      tone(base * 1.15, base * 0.45, 0.13, "triangle", 0.075);
      tone(base * 1.8, base * 0.9, 0.08, "sine", 0.04, 0.02);
    } else if (skinId === "arcane") {
      tone(base, base * 1.25, 0.22, "sine", 0.065);
      tone(base * 1.5, base * 1.52, 0.24, "sine", 0.045, 0.03);
    } else if (skinId === "frost") {
      tone(base, base * 1.02, 0.2, "sine", 0.06);
      tone(base * 2, base * 1.98, 0.16, "sine", 0.035, 0.015);
    } else if (skinId === "flame") {
      tone(base, base * 0.4, 0.16, "sawtooth", 0.045);
      tone(base * 1.4, base * 0.55, 0.13, "triangle", 0.06);
    } else if (skinId === "kawaii") {
      tone(base * 0.85, base * 1.28, 0.12, "sine", 0.08);
      tone(base * 1.25, base * 1.45, 0.11, "sine", 0.05, 0.05);
    } else if (skinId === "tet") {
      tone(base, base * 0.96, 0.16, "triangle", 0.075);
      tone(base * 1.5, base * 1.48, 0.18, "sine", 0.045, 0.03);
    } else if (skinId === "sakura") {
      tone(base, base * 0.92, 0.18, "triangle", 0.065);
      tone(base * 1.25, base * 1.2, 0.15, "sine", 0.035, 0.02);
    } else {
      tone(base, base * 0.5, 0.14, "sine", 0.095);
    }
  } catch {}
}
