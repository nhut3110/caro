export const THEMES = [
  {
    id: "classic",
    name: "Cổ điển",
    cat: "Cơ bản",
    dark: false,
    swatch: ["#eaf6ff", "#ffffff", "#cddef1", "#2679f5"],
    ambient: null,
  },
  {
    id: "tet",
    name: "Tết Nguyên Đán",
    cat: "Lễ hội",
    dark: false,
    swatch: ["#b81d2a", "#fff7ea", "#e8c07a", "#f5b82e"],
    ambient: "tet",
  },
  {
    id: "noel",
    name: "Giáng Sinh Tuyết",
    cat: "Lễ hội",
    dark: true,
    swatch: ["#143d32", "#f4fbff", "#b8dce8", "#e53e4d"],
    ambient: "noel",
  },
  {
    id: "sakura",
    name: "Hoa Anh Đào",
    cat: "Mùa Xuân",
    dark: false,
    swatch: ["#ffe4ee", "#fff9fb", "#f0bfd2", "#e85c90"],
    ambient: "sakura",
  },
  {
    id: "autumn",
    name: "Thu Lá Đỏ",
    cat: "Mùa Thu",
    dark: false,
    swatch: ["#fbe3c4", "#fffaf2", "#e4c29b", "#d95b26"],
    ambient: "autumn",
  },
  {
    id: "rain",
    name: "Đêm Mưa Rào",
    cat: "Thời tiết",
    dark: true,
    swatch: ["#132238", "#1a2f4a", "#2d4c73", "#38bdf8"],
    ambient: "rain",
  },
  {
    id: "sunset",
    name: "Hoàng Hôn Biển",
    cat: "Mùa Hè",
    dark: false,
    swatch: ["#ffd4b8", "#fffaf5", "#f0ccb0", "#f97316"],
    ambient: "sunset",
  },
  {
    id: "arcane",
    name: "Ma Thuật Huyền Bí",
    cat: "Ma thuật",
    dark: true,
    swatch: ["#171232", "#201944", "#46377d", "#c084fc"],
    ambient: "arcane",
  },
];

export const SKINS = [
  {
    id: "basic",
    name: "Cơ bản",
    tag: "Kinh điển · Gọn nét",
    fx: "basic",
    winTitle: "Chiến thắng!",
    loseEffect: "basic",
    sound: { x: 710, o: 510, type: "sine" },
  },
  {
    id: "neon",
    name: "Cyber Neon",
    tag: "Tia laser · Sốc điện",
    fx: "neon",
    loseEffect: "glitch",
    sound: { x: 860, o: 560, type: "triangle" },
  },
  {
    id: "arcane",
    name: "Pháp Thuật",
    tag: "Cổ ngữ · Vòng ma pháp",
    fx: "arcane",
    loseEffect: "mist",
    sound: { x: 784, o: 587, type: "sine" },
  },
  {
    id: "sakura",
    name: "Hoa Anh Đào",
    tag: "Cánh hoa bay · Thư thái",
    fx: "sakura",
    loseEffect: "petals",
    sound: { x: 659, o: 523, type: "triangle" },
  },
  {
    id: "frost",
    name: "Băng Tinh Thể",
    tag: "Pha lê băng · Tuyết vỡ",
    fx: "frost",
    loseEffect: "freeze",
    sound: { x: 1046, o: 784, type: "sine" },
  },
  {
    id: "flame",
    name: "Lửa Rồng",
    tag: "Tia lửa · Nhật thực",
    fx: "flame",
    loseEffect: "ash",
    sound: { x: 440, o: 330, type: "sawtooth" },
  },
  {
    id: "tet",
    name: "Tài Lộc Tết",
    tag: "Pháo hoa · Tiền vàng",
    fx: "tet",
    loseEffect: "lantern",
    sound: { x: 880, o: 659, type: "triangle" },
  },
  {
    id: "kawaii",
    name: "Mèo Kẹo Ngọt",
    tag: "Tim bay · Bong bóng",
    fx: "kawaii",
    loseEffect: "cloud",
    sound: { x: 740, o: 622, type: "sine" },
  },
];

export const themeById = (id) =>
  THEMES.find((t) => t.id === id) ?? THEMES[0];
export const skinById = (id) =>
  SKINS.find((s) => s.id === id) ?? SKINS[0];

// Shared global SVG gradients & filters injected once into document.body (zero duplicate IDs!)
const SHARED_DEFS = `<svg id="skin-defs" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">
<defs>
  <linearGradient id="sk-neon-x" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#80f8ff"/><stop offset="50%" stop-color="#00d8ff"/><stop offset="100%" stop-color="#2563eb"/>
  </linearGradient>
  <linearGradient id="sk-neon-o" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#ff9cf5"/><stop offset="50%" stop-color="#f43f9c"/><stop offset="100%" stop-color="#9333ea"/>
  </linearGradient>

  <linearGradient id="sk-arc-x" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#fff0a6"/><stop offset="45%" stop-color="#f5b82e"/><stop offset="100%" stop-color="#2563eb"/>
  </linearGradient>
  <linearGradient id="sk-arc-o" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#f0abfc"/><stop offset="55%" stop-color="#a855f7"/><stop offset="100%" stop-color="#4c1d95"/>
  </linearGradient>

  <linearGradient id="sk-sak-x" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#5b7cff"/><stop offset="100%" stop-color="#293b8a"/>
  </linearGradient>
  <linearGradient id="sk-sak-o" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#ffd1e3"/><stop offset="55%" stop-color="#ff77a9"/><stop offset="100%" stop-color="#d93b75"/>
  </linearGradient>

  <linearGradient id="sk-ice-x" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#e0f7ff"/><stop offset="45%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0369a1"/>
  </linearGradient>
  <linearGradient id="sk-ice-o" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#f0f9ff"/><stop offset="45%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#0284c7"/>
  </linearGradient>

  <linearGradient id="sk-flm-x" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#fef08a"/><stop offset="45%" stop-color="#f97316"/><stop offset="100%" stop-color="#b91c1c"/>
  </linearGradient>
  <linearGradient id="sk-flm-o" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#fde047"/><stop offset="50%" stop-color="#fb923c"/><stop offset="100%" stop-color="#dc2626"/>
  </linearGradient>

  <linearGradient id="sk-tet-x" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#ff6b6b"/><stop offset="55%" stop-color="#dc2626"/><stop offset="100%" stop-color="#991b1b"/>
  </linearGradient>
  <linearGradient id="sk-tet-gold" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#fff5a8"/><stop offset="45%" stop-color="#facc15"/><stop offset="100%" stop-color="#ca8a04"/>
  </linearGradient>

  <linearGradient id="sk-kaw-x" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#7dd3fc"/><stop offset="55%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#1d4ed8"/>
  </linearGradient>
  <linearGradient id="sk-kaw-o" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#fbcfe8"/><stop offset="55%" stop-color="#f472b6"/><stop offset="100%" stop-color="#db2777"/>
  </linearGradient>
</defs>
</svg>`;

export function mountSkinDefs() {
  if (document.getElementById("skin-defs")) return;
  document.body.insertAdjacentHTML("afterbegin", SHARED_DEFS);
}

// Handcrafted SVG pieces — every X reads cleanly as X, every O reads cleanly as O!
const PIECE_SVGS = {
  neon: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <g stroke-linecap="round">
        <path d="M14 14L50 50M50 14L14 50" stroke="#00d8ff" stroke-width="14" opacity=".28"/>
        <path d="M14 14L50 50M50 14L14 50" stroke="url(#sk-neon-x)" stroke-width="9"/>
        <path d="M16 16L48 48M48 16L16 48" stroke="#e8ffff" stroke-width="2.6"/>
      </g>
      <circle cx="32" cy="32" r="4.2" fill="#fff"/>
      <circle cx="14" cy="14" r="2.2" fill="#b5fbff"/><circle cx="50" cy="50" r="2.2" fill="#b5fbff"/>
      <circle cx="50" cy="14" r="2.2" fill="#b5fbff"/><circle cx="14" cy="50" r="2.2" fill="#b5fbff"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="20" stroke="#f43f9c" stroke-width="13" opacity=".26"/>
      <circle cx="32" cy="32" r="20" stroke="url(#sk-neon-o)" stroke-width="8.5"/>
      <circle cx="32" cy="32" r="20" stroke="#ffe4fb" stroke-width="2.3" stroke-dasharray="20 9 7 9" stroke-linecap="round"/>
      <circle cx="32" cy="12" r="2.5" fill="#fff"/>
      <circle cx="32" cy="52" r="2.5" fill="#fff"/>
    </svg>`,
  },
  arcane: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M11 11L21 15L32 26L43 15L53 11L49 21L38 32L49 43L53 53L43 49L32 38L21 49L11 53L15 43L26 32L15 21Z" fill="url(#sk-arc-x)" stroke="#1e3a8a" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M17 17L47 47M47 17L17 47" stroke="#fff7c2" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M32 23L37 32L32 41L27 32Z" fill="#fff9d6" stroke="#b45309" stroke-width="1.5"/>
      <circle cx="32" cy="32" r="2.4" fill="#38bdf8"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="21" stroke="url(#sk-arc-o)" stroke-width="8"/>
      <circle cx="32" cy="32" r="21" stroke="#f5d0fe" stroke-width="1.8" stroke-dasharray="5 5"/>
      <circle cx="32" cy="32" r="14" stroke="#facc15" stroke-width="1.7" opacity=".88"/>
      <path d="M32 5L34.5 11.5L41 14L34.5 16.5L32 23L29.5 16.5L23 14L29.5 11.5Z" fill="#fef08a" stroke="#a16207" stroke-width="1.2" transform="translate(0,-3) scale(.62)" transform-origin="32 14"/>
      <circle cx="13" cy="32" r="2.4" fill="#fde047"/>
      <circle cx="51" cy="32" r="2.4" fill="#fde047"/>
      <circle cx="32" cy="53" r="2.4" fill="#fde047"/>
    </svg>`,
  },
  sakura: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M14 15C22 22 42 42 50 49M50 15C42 22 22 42 14 49" stroke="url(#sk-sak-x)" stroke-width="10.5" stroke-linecap="round"/>
      <path d="M16 17L48 47M48 17L16 47" stroke="#dbeafe" stroke-width="2" stroke-linecap="round" opacity=".6"/>
      <g transform="translate(32,32)">
        <ellipse rx="4.2" ry="7.2" transform="rotate(0) translate(0,-6)" fill="#ffb3d1"/>
        <ellipse rx="4.2" ry="7.2" transform="rotate(72) translate(0,-6)" fill="#ff8ab8"/>
        <ellipse rx="4.2" ry="7.2" transform="rotate(144) translate(0,-6)" fill="#ffb3d1"/>
        <ellipse rx="4.2" ry="7.2" transform="rotate(216) translate(0,-6)" fill="#ff8ab8"/>
        <ellipse rx="4.2" ry="7.2" transform="rotate(288) translate(0,-6)" fill="#ffb3d1"/>
        <circle r="3.4" fill="#fde047"/>
      </g>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="19" stroke="url(#sk-sak-o)" stroke-width="8.5"/>
      <circle cx="32" cy="32" r="19" stroke="#fff0f6" stroke-width="2" opacity=".75"/>
      <g fill="#ff9ec2" stroke="#d93b75" stroke-width="1.3">
        <path d="M32 7C36 7 38 12 32 16C26 12 28 7 32 7Z"/>
        <path d="M32 7C36 7 38 12 32 16C26 12 28 7 32 7Z" transform="rotate(72 32 32)"/>
        <path d="M32 7C36 7 38 12 32 16C26 12 28 7 32 7Z" transform="rotate(144 32 32)"/>
        <path d="M32 7C36 7 38 12 32 16C26 12 28 7 32 7Z" transform="rotate(216 32 32)"/>
        <path d="M32 7C36 7 38 12 32 16C26 12 28 7 32 7Z" transform="rotate(288 32 32)"/>
      </g>
      <circle cx="32" cy="13" r="1.8" fill="#fef08a"/>
      <circle cx="50" cy="26" r="1.8" fill="#fef08a"/>
      <circle cx="43" cy="47" r="1.8" fill="#fef08a"/>
      <circle cx="21" cy="47" r="1.8" fill="#fef08a"/>
      <circle cx="14" cy="26" r="1.8" fill="#fef08a"/>
    </svg>`,
  },
  frost: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M12 12L24 16L32 24L40 16L52 12L48 24L40 32L48 40L52 52L40 48L32 40L24 48L12 52L16 40L24 32L16 24Z" fill="url(#sk-ice-x)" stroke="#0369a1" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M15 15L49 49M49 15L15 49" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M32 25L39 32L32 39L25 32Z" fill="#e0f7ff" stroke="#38bdf8" stroke-width="1.6"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="19.5" stroke="url(#sk-ice-o)" stroke-width="8.5"/>
      <circle cx="32" cy="32" r="19.5" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="12 6"/>
      <g fill="#e0f7ff" stroke="#0284c7" stroke-width="1.4" stroke-linejoin="round">
        <polygon points="32,6 35.5,14 32,17 28.5,14"/>
        <polygon points="32,6 35.5,14 32,17 28.5,14" transform="rotate(60 32 32)"/>
        <polygon points="32,6 35.5,14 32,17 28.5,14" transform="rotate(120 32 32)"/>
        <polygon points="32,6 35.5,14 32,17 28.5,14" transform="rotate(180 32 32)"/>
        <polygon points="32,6 35.5,14 32,17 28.5,14" transform="rotate(240 32 32)"/>
        <polygon points="32,6 35.5,14 32,17 28.5,14" transform="rotate(300 32 32)"/>
      </g>
    </svg>`,
  },
  flame: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M11 14C17 10 25 18 32 25C39 18 47 10 53 14C54 21 46 27 39 32C46 37 54 43 53 50C47 54 39 46 32 39C25 46 17 54 11 50C10 43 18 37 25 32C18 27 10 21 11 14Z" fill="url(#sk-flm-x)" stroke="#991b1b" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M16 17L48 47M48 17L16 47" stroke="#fef9c3" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="32" cy="32" r="4.5" fill="#fffbeb"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="21" stroke="#f97316" stroke-width="11" opacity=".28"/>
      <circle cx="32" cy="32" r="19.5" stroke="url(#sk-flm-o)" stroke-width="8.5"/>
      <path d="M32 9C39 9 48 14 51 23" stroke="#fef9c3" stroke-width="3" stroke-linecap="round"/>
      <path d="M32 55C23 55 15 49 13 40" stroke="#fef08a" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M47 11L53 15L46 19Z" fill="#fde047"/>
      <path d="M17 53L11 49L18 45Z" fill="#fde047"/>
    </svg>`,
  },
  tet: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M14 14L50 50M50 14L14 50" stroke="url(#sk-tet-gold)" stroke-width="14" stroke-linecap="round"/>
      <path d="M14 14L50 50M50 14L14 50" stroke="url(#sk-tet-x)" stroke-width="9" stroke-linecap="round"/>
      <rect x="25.5" y="25.5" width="13" height="13" rx="2.5" transform="rotate(45 32 32)" fill="url(#sk-tet-gold)" stroke="#991b1b" stroke-width="1.8"/>
      <circle cx="32" cy="32" r="2.4" fill="#dc2626"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="22" fill="url(#sk-tet-gold)" stroke="#b45309" stroke-width="2.4"/>
      <circle cx="32" cy="32" r="17.5" stroke="#fff7c2" stroke-width="1.6" stroke-dasharray="4 3"/>
      <rect x="23" y="23" width="18" height="18" rx="2.5" fill="#fff7ea" stroke="#b45309" stroke-width="2.4"/>
      <circle cx="32" cy="14" r="2" fill="#dc2626"/>
      <circle cx="32" cy="50" r="2" fill="#dc2626"/>
      <circle cx="14" cy="32" r="2" fill="#dc2626"/>
      <circle cx="50" cy="32" r="2" fill="#dc2626"/>
    </svg>`,
  },
  kawaii: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M16 16L48 48M48 16L16 48" stroke="#1d4ed8" stroke-width="14.5" stroke-linecap="round"/>
      <path d="M16 16L48 48M48 16L16 48" stroke="url(#sk-kaw-x)" stroke-width="10.5" stroke-linecap="round"/>
      <path d="M17 15L25 23M47 15L39 23" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity=".85"/>
      <circle cx="28" cy="31" r="1.9" fill="#1e293b"/>
      <circle cx="36" cy="31" r="1.9" fill="#1e293b"/>
      <path d="M30 34.5Q32 36.8 34 34.5" stroke="#1e293b" stroke-width="1.7" stroke-linecap="round"/>
      <circle cx="25.5" cy="33.5" r="1.8" fill="#fda4af" opacity=".85"/>
      <circle cx="38.5" cy="33.5" r="1.8" fill="#fda4af" opacity=".85"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M16 21L19 9L28 16Z" fill="#f472b6" stroke="#be185d" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M48 21L45 9L36 16Z" fill="#f472b6" stroke="#be185d" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="32" cy="34" r="19" stroke="#be185d" stroke-width="11.5"/>
      <circle cx="32" cy="34" r="19" stroke="url(#sk-kaw-o)" stroke-width="8"/>
      <path d="M21 22A15 15 0 0 1 39 19" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity=".85"/>
      <circle cx="19" cy="14.5" r="1.8" fill="#fde047"/>
      <circle cx="45" cy="14.5" r="1.8" fill="#fde047"/>
    </svg>`,
  },
};

export function markHTML(owner, skinId = "basic", preview = false) {
  const side = owner === 1 ? "x" : "o";
  const cls =
    "mark " +
    side +
    (skinId !== "basic" ? " custom skin-" + skinId : "") +
    (preview ? " preview" : "");
  const svg = PIECE_SVGS[skinId]?.[side];
  if (!svg) return `<span class="${cls}"></span>`;
  return `<span class="${cls}">${svg}</span>`;
}
