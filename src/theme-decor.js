// AAA Scenic Stage Backdrop + Sculpted Board-Frame Ornaments.
// Scenic backdrops are pre-rendered high-art WebP textures promoted onto a single GPU layer
// (zero layout thrash, zero heavy SVG filters, locked 60/120fps on mobile).

const STAGE_FX = {
  noel: `
    <div class="stage-garland">
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" fill="none">
        <path d="M-20 10 Q 150 62, 300 18 T 600 22 T 900 18 T 1220 12" stroke="#0c362c" stroke-width="3.2" stroke-linecap="round" opacity=".82"/>
        <g class="bulbs-a">
          <circle cx="95" cy="36" r="15" fill="#ff4d5a" opacity=".26"/><ellipse cx="95" cy="36" rx="5" ry="7.5" fill="#ff5e6c" stroke="#fff3c4" stroke-width="1"/>
          <circle cx="290" cy="24" r="15" fill="#38bdf8" opacity=".26"/><ellipse cx="290" cy="24" rx="5" ry="7.5" fill="#7dd3fc" stroke="#ffffff" stroke-width="1"/>
          <circle cx="505" cy="40" r="15" fill="#facc15" opacity=".3"/><ellipse cx="505" cy="40" rx="5" ry="7.5" fill="#fef08a" stroke="#ffffff" stroke-width="1"/>
          <circle cx="715" cy="36" r="15" fill="#ff4d5a" opacity=".26"/><ellipse cx="715" cy="36" rx="5" ry="7.5" fill="#ff5e6c" stroke="#fff3c4" stroke-width="1"/>
          <circle cx="920" cy="24" r="15" fill="#34d399" opacity=".26"/><ellipse cx="920" cy="24" rx="5" ry="7.5" fill="#6ee7b7" stroke="#ffffff" stroke-width="1"/>
          <circle cx="1115" cy="32" r="15" fill="#facc15" opacity=".3"/><ellipse cx="1115" cy="32" rx="5" ry="7.5" fill="#fef08a" stroke="#ffffff" stroke-width="1"/>
        </g>
        <g class="bulbs-b">
          <circle cx="195" cy="42" r="15" fill="#facc15" opacity=".3"/><ellipse cx="195" cy="42" rx="5" ry="7.5" fill="#fde047" stroke="#ffffff" stroke-width="1"/>
          <circle cx="400" cy="38" r="15" fill="#34d399" opacity=".26"/><ellipse cx="400" cy="38" rx="5" ry="7.5" fill="#6ee7b7" stroke="#ffffff" stroke-width="1"/>
          <circle cx="605" cy="28" r="15" fill="#ff4d5a" opacity=".26"/><ellipse cx="605" cy="28" rx="5" ry="7.5" fill="#ff6b78" stroke="#fff3c4" stroke-width="1"/>
          <circle cx="815" cy="40" r="15" fill="#38bdf8" opacity=".26"/><ellipse cx="815" cy="40" rx="5" ry="7.5" fill="#7dd3fc" stroke="#ffffff" stroke-width="1"/>
          <circle cx="1020" cy="38" r="15" fill="#ff4d5a" opacity=".26"/><ellipse cx="1020" cy="38" rx="5" ry="7.5" fill="#ff5e6c" stroke="#fff3c4" stroke-width="1"/>
        </g>
      </svg>
    </div>`,
  rain: `<div class="rain-lightning"></div>`,
  arcane: `<div class="arcane-halo"></div>`,
};

const FRAME_SVGS = {
  noel: `
    <svg class="frame-snow-top" viewBox="0 0 600 28" preserveAspectRatio="none" fill="none">
      <path d="M6 12 Q45 0 92 10 Q145 19 195 7 Q255 -2 315 11 Q375 20 435 8 Q495 -1 548 10 Q578 16 594 11 L594 20 Q562 24 535 17 Q500 28 468 18 Q425 25 385 16 Q335 28 292 17 Q242 26 196 17 Q148 27 104 16 Q56 26 18 18 L6 16Z" fill="#ffffff"/>
      <path d="M6 15 Q56 24 104 15 Q148 25 196 16 Q242 24 292 16 Q335 26 385 15 Q425 23 468 17 Q500 26 535 16 Q562 22 594 17" stroke="#bae6fd" stroke-width="2" fill="none"/>
    </svg>
    <svg class="frame-charm tr" viewBox="0 0 54 44" fill="none">
      <path d="M27 22 Q11 10 4 21 Q14 29 27 22Z" fill="#15803d" stroke="#064e3b" stroke-width="1.6"/>
      <path d="M27 22 Q43 10 50 21 Q40 29 27 22Z" fill="#16a34a" stroke="#064e3b" stroke-width="1.6"/>
      <path d="M27 22 Q20 38 30 41 Q35 32 27 22Z" fill="#15803d" stroke="#064e3b" stroke-width="1.4"/>
      <circle cx="24" cy="20" r="5" fill="#ef4444" stroke="#991b1b" stroke-width="1.2"/>
      <circle cx="31" cy="22" r="4.6" fill="#dc2626" stroke="#991b1b" stroke-width="1.2"/>
      <circle cx="27" cy="15" r="4.4" fill="#f87171" stroke="#991b1b" stroke-width="1.2"/>
      <circle cx="22.5" cy="18.5" r="1.4" fill="#fff"/>
    </svg>`,

  tet: `
    <span class="tet-corner tl"></span><span class="tet-corner tr"></span>
    <span class="tet-corner bl"></span><span class="tet-corner br"></span>
    <svg class="frame-charm tr" viewBox="0 0 48 48" fill="none">
      <g transform="translate(24,24)" fill="#facc15" stroke="#92400e" stroke-width="1.4">
        <circle cx="0" cy="-10" r="7.5"/><circle cx="9.5" cy="-3" r="7.5"/><circle cx="6" cy="8.5" r="7.5"/><circle cx="-6" cy="8.5" r="7.5"/><circle cx="-9.5" cy="-3" r="7.5"/>
        <circle r="4.5" fill="#dc2626" stroke="#fef08a" stroke-width="1.4"/>
      </g>
    </svg>`,

  sakura: `
    <svg class="frame-charm tl" viewBox="0 0 56 56" fill="none">
      <g transform="translate(24,24)">
        <ellipse rx="6.5" ry="11" transform="rotate(0) translate(0,-9)" fill="#ffb3d1" stroke="#d93b75" stroke-width="1"/>
        <ellipse rx="6.5" ry="11" transform="rotate(72) translate(0,-9)" fill="#ff8ab8" stroke="#d93b75" stroke-width="1"/>
        <ellipse rx="6.5" ry="11" transform="rotate(144) translate(0,-9)" fill="#ffb3d1" stroke="#d93b75" stroke-width="1"/>
        <ellipse rx="6.5" ry="11" transform="rotate(216) translate(0,-9)" fill="#ff8ab8" stroke="#d93b75" stroke-width="1"/>
        <ellipse rx="6.5" ry="11" transform="rotate(288) translate(0,-9)" fill="#ffd1e4" stroke="#d93b75" stroke-width="1"/>
        <circle r="4" fill="#fde047"/>
      </g>
      <g transform="translate(42,38) scale(.58)">
        <ellipse rx="6.5" ry="11" transform="rotate(15) translate(0,-9)" fill="#ffd1e4"/>
        <ellipse rx="6.5" ry="11" transform="rotate(87) translate(0,-9)" fill="#ff9ec4"/>
        <ellipse rx="6.5" ry="11" transform="rotate(159) translate(0,-9)" fill="#ffd1e4"/>
        <ellipse rx="6.5" ry="11" transform="rotate(231) translate(0,-9)" fill="#ff9ec4"/>
        <ellipse rx="6.5" ry="11" transform="rotate(303) translate(0,-9)" fill="#ffb3d1"/>
        <circle r="3.8" fill="#f59e0b"/>
      </g>
    </svg>`,

  autumn: `
    <span class="brass-pin tl"></span><span class="brass-pin tr"></span>
    <span class="brass-pin bl"></span><span class="brass-pin br"></span>
    <svg class="frame-charm tr" viewBox="0 0 52 52" fill="none">
      <path d="M26 6 L31 19 L44 19 L35 28 L39 41 L26 33 L13 41 L17 28 L8 19 L21 19Z" fill="#ea580c" stroke="#7c2d12" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M26 14 L26 38 M26 24 L35 21 M26 24 L17 21" stroke="#fef3c7" stroke-width="1.3" stroke-linecap="round"/>
    </svg>`,

  rain: `
    <div class="rain-frame-drops">
      <i style="left:12%"></i><i style="left:29%;height:8px"></i><i style="left:48%"></i>
      <i style="left:67%;height:7px"></i><i style="left:85%"></i>
    </div>`,

  sunset: `
    <svg class="frame-charm tr" viewBox="0 0 48 48" fill="none">
      <path d="M24 5 L28.5 17 L41 18 L31.5 26 L34.5 39 L24 32 L13.5 39 L16.5 26 L7 18 L19.5 17Z" fill="#fb923c" stroke="#c2410c" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="24" cy="23" r="3" fill="#fef08a"/>
    </svg>`,

  arcane: `
    <span class="arcane-corner tl"></span><span class="arcane-corner tr"></span>
    <span class="arcane-corner bl"></span><span class="arcane-corner br"></span>
    <svg class="frame-charm tr" viewBox="0 0 46 46" fill="none">
      <path d="M23 3 L27 18 L42 23 L27 28 L23 43 L19 28 L4 23 L19 18Z" fill="#fde047" stroke="#a855f7" stroke-width="1.5"/>
      <circle cx="23" cy="23" r="3.5" fill="#ffffff"/>
    </svg>`,
};

export function applyThemeDecor(themeId = "classic") {
  let stage = document.getElementById("theme-stage");
  if (!stage) {
    stage = document.createElement("div");
    stage.id = "theme-stage";
    stage.setAttribute("aria-hidden", "true");
    document.body.prepend(stage);
  }
  const id = themeId || "classic";
  stage.innerHTML =
    `<div class="stage-bg" style="background-image:url('/themes/${id}-bg.webp')"></div>` +
    `<div class="stage-veil"></div>` +
    (STAGE_FX[id] || "");

  const frame = document.getElementById("frame");
  if (frame) {
    let fd = document.getElementById("frame-decor");
    if (!fd) {
      fd = document.createElement("div");
      fd.id = "frame-decor";
      fd.setAttribute("aria-hidden", "true");
      frame.prepend(fd);
    }
    fd.innerHTML = FRAME_SVGS[id] || "";
  }
}
