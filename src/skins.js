// 29 Handcrafted SSS-tier Skin Pairs (56 high-DPI illustrated chibi WebP stickers + classic X/O)
// Concise 1-line titles & uniform die-cut sticker padding for crisp Studio & board alignment.

export const SKIN_CATS = [
  { id: "all", label: "Tất cả" },
  { id: "meme", label: "Meme & Anime" },
  { id: "festival", label: "Lễ hội" },
  { id: "cute", label: "Thú cưng" },
  { id: "fantasy", label: "Thần thoại" },
  { id: "fun", label: "Vui nhộn" },
  { id: "xo", label: "X · O" },
];

export const SKINS = [
  // ---- Meme, Anime & Discord Emoji Legends ----
  {
    id: "phoebenuonuo",
    name: "Phoebe & Nuonuo",
    pair: "Chubby · Nuonuo",
    cat: "meme",
    fx: "kawaii",
    loseEffect: "cloud",
    sound: { x: 784, o: 659, style: "bubbly" },
  },
  {
    id: "mambodoro",
    name: "Mambo & Doro",
    pair: "Mambo · Doro",
    cat: "meme",
    fx: "kawaii",
    loseEffect: "cloud",
    sound: { x: 830, o: 622, style: "bubbly" },
  },
  {
    id: "gugugaga",
    name: "Gugugaga & Capy",
    pair: "Gugugaga · Capybara",
    cat: "meme",
    fx: "boba",
    loseEffect: "cloud",
    sound: { x: 698, o: 523, style: "bubble" },
  },
  {
    id: "pepedoge",
    name: "Pepe & Doge",
    pair: "Pepe Xanh · Doge Bonk",
    cat: "meme",
    fx: "candy",
    loseEffect: "glitch",
    sound: { x: 587, o: 740, style: "bubbly" },
  },
  {
    id: "loopycapoo",
    name: "Loopy & Capoo",
    pair: "Loopy · Mèo Capoo",
    cat: "meme",
    fx: "paw",
    loseEffect: "cloud",
    sound: { x: 740, o: 659, style: "bubbly" },
  },
  {
    id: "animeclash",
    name: "Lục Nhãn & Ấn Quỷ",
    pair: "Vô Cực · Nguyền Vương",
    cat: "meme",
    fx: "neon",
    loseEffect: "glitch",
    sound: { x: 932, o: 415, style: "arcane" },
  },
  {
    id: "discordblob",
    name: "Discord Meme",
    pair: "Blob Hype · Mèo Khóc",
    cat: "meme",
    fx: "candy",
    loseEffect: "cloud",
    sound: { x: 830, o: 554, style: "pixel" },
  },

  // ---- Lễ hội & Văn hóa ----
  {
    id: "noel",
    name: "Giáng Sinh Cute",
    pair: "Santa · Tuần Lộc",
    cat: "festival",
    fx: "noel",
    loseEffect: "freeze",
    sound: { x: 880, o: 659, style: "jingle" },
  },
  {
    id: "halloween",
    name: "Halloween",
    pair: "Bí Ngô · Bé Ma Cute",
    cat: "festival",
    fx: "halloween",
    loseEffect: "spooky",
    sound: { x: 440, o: 622, style: "spooky" },
  },
  {
    id: "tet",
    name: "Xuân Mai Đào",
    pair: "Hoa Mai · Hoa Đào",
    cat: "festival",
    fx: "tet",
    loseEffect: "lantern",
    sound: { x: 880, o: 659, style: "tet" },
  },
  {
    id: "midautumn",
    name: "Đêm Trung Thu",
    pair: "Đèn Sao · Thỏ Ngọc",
    cat: "festival",
    fx: "midautumn",
    loseEffect: "mist",
    sound: { x: 784, o: 523, style: "koto" },
  },

  // ---- Thú cưng ----
  {
    id: "catdog",
    name: "Mèo & Corgi",
    pair: "Mèo Cam · Cún Corgi",
    cat: "cute",
    fx: "paw",
    loseEffect: "cloud",
    sound: { x: 740, o: 587, style: "bubbly" },
  },
  {
    id: "panda",
    name: "Panda & Gấu Dâu",
    pair: "Gấu Trúc · Gấu Hồng",
    cat: "cute",
    fx: "kawaii",
    loseEffect: "cloud",
    sound: { x: 698, o: 554, style: "bubbly" },
  },
  {
    id: "frogduck",
    name: "Ếch & Vịt Vàng",
    pair: "Ếch Cốm · Vịt Con",
    cat: "cute",
    fx: "water",
    loseEffect: "cloud",
    sound: { x: 659, o: 784, style: "bubble" },
  },
  {
    id: "foxowl",
    name: "Cáo & Cú Tuyết",
    pair: "Cáo Lửa · Cú Trắng",
    cat: "cute",
    fx: "feather",
    loseEffect: "petals",
    sound: { x: 659, o: 494, style: "koto" },
  },

  // ---- Thần thoại & Vũ trụ ----
  {
    id: "sunmoon",
    name: "Nhật Nguyệt",
    pair: "Mặt Trời · Trăng Sao",
    cat: "fantasy",
    fx: "solar",
    loseEffect: "mist",
    sound: { x: 784, o: 523, style: "arcane" },
  },
  {
    id: "dragonice",
    name: "Lửa & Băng",
    pair: "Hỏa Long · Băng Tinh",
    cat: "fantasy",
    fx: "flame",
    loseEffect: "ash",
    sound: { x: 440, o: 988, style: "flame" },
  },
  {
    id: "space",
    name: "Vũ Trụ",
    pair: "Tên Lửa · Đĩa Bay UFO",
    cat: "fantasy",
    fx: "space",
    loseEffect: "glitch",
    sound: { x: 740, o: 466, style: "neon" },
  },
  {
    id: "angeldevil",
    name: "Thiên Thần & Quỷ",
    pair: "Hào Quang · Tiểu Quỷ",
    cat: "fantasy",
    fx: "angel",
    loseEffect: "ash",
    sound: { x: 988, o: 370, style: "arcane" },
  },
  {
    id: "knightmage",
    name: "Hiệp Sĩ & Pháp Sư",
    pair: "Khiên Xanh · Pháp Sư",
    cat: "fantasy",
    fx: "knight",
    loseEffect: "mist",
    sound: { x: 587, o: 784, style: "tet" },
  },

  // ---- Ẩm thực & Vui nhộn ----
  {
    id: "food",
    name: "Tiệc Ăn Vặt",
    pair: "Pizza · Bánh Donut",
    cat: "fun",
    fx: "candy",
    loseEffect: "cloud",
    sound: { x: 740, o: 622, style: "bubbly" },
  },
  {
    id: "boba",
    name: "Trà Sữa & Matcha",
    pair: "Trân Châu · Matcha",
    cat: "fun",
    fx: "boba",
    loseEffect: "cloud",
    sound: { x: 622, o: 740, style: "bubble" },
  },
  {
    id: "ocean",
    name: "Đại Dương",
    pair: "Bạch Tuộc · Sao Biển",
    cat: "fun",
    fx: "water",
    loseEffect: "cloud",
    sound: { x: 587, o: 784, style: "bubble" },
  },
  {
    id: "sakura",
    name: "Đào & Lá Phong",
    pair: "Anh Đào · Lá Phong Đỏ",
    cat: "fun",
    fx: "sakura",
    loseEffect: "petals",
    sound: { x: 659, o: 523, style: "koto" },
  },
  {
    id: "pixel",
    name: "Arcade 8-Bit",
    pair: "Tim Pixel · Kim Cương",
    cat: "fun",
    fx: "pixel",
    loseEffect: "glitch",
    sound: { x: 880, o: 660, style: "pixel" },
  },

  // ---- Biến tấu X · O ----
  {
    id: "basic",
    name: "Cơ bản",
    pair: "X Xanh · O Đỏ",
    cat: "xo",
    fx: "basic",
    loseEffect: "basic",
    sound: { x: 710, o: 510, style: "basic" },
  },
  {
    id: "neon",
    name: "Cyber Neon",
    pair: "Laser X · Plasma O",
    cat: "xo",
    fx: "neon",
    loseEffect: "glitch",
    sound: { x: 880, o: 587, style: "neon" },
  },
  {
    id: "arcane",
    name: "Pháp Thuật",
    pair: "Cổ Ngữ · Cổng Sao",
    cat: "xo",
    fx: "arcane",
    loseEffect: "mist",
    sound: { x: 784, o: 587, style: "arcane" },
  },
  {
    id: "frost",
    name: "Băng Tinh Thể",
    pair: "Pha Lê Băng · Tuyết",
    cat: "xo",
    fx: "frost",
    loseEffect: "freeze",
    sound: { x: 1046, o: 784, style: "frost" },
  },
];

const BASE =
  (typeof import.meta !== "undefined" && import.meta.env?.BASE_URL) || "/";

const SKIN_SET = new Set(SKINS.map((s) => s.id));
const SKIN_ALIASES = { phoebedoro: "phoebenuonuo" };
const normalizeSkinId = (id) => SKIN_ALIASES[id] ?? id;

export const skinById = (id) => {
  const nid = normalizeSkinId(id);
  return SKINS.find((s) => s.id === nid) ?? SKINS.find((s) => s.id === "basic");
};

export function skinUrl(skinId, side) {
  return `${BASE}skins/${normalizeSkinId(skinId)}-${side}.webp`;
}

// Preload active skin bitmaps so first move renders with zero frame delay
const preloaded = new Set();
export function preloadSkin(skinId) {
  const nid = normalizeSkinId(skinId);
  if (!nid || nid === "basic" || !SKIN_SET.has(nid) || preloaded.has(nid)) return;
  if (typeof Image === "undefined") return;
  preloaded.add(nid);
  for (const side of ["x", "o"]) {
    const img = new Image();
    img.decoding = "async";
    img.src = skinUrl(nid, side);
  }
}

export function mountSkinDefs() {
  // No inline SVG defs needed anymore — custom skins use GPU-cached high-DPI WebP stickers
}

export function markHTML(owner, skinId = "basic", preview = false) {
  const side = owner === 1 ? "x" : "o";
  const nid = normalizeSkinId(skinId);
  const resolved = SKIN_SET.has(nid) ? nid : "basic";
  const cls =
    "mark " +
    side +
    (resolved !== "basic" ? " custom skin-" + resolved : "") +
    (preview ? " preview" : "");
  if (resolved === "basic") return `<span class="${cls}"></span>`;
  return `<span class="${cls}"><img src="${skinUrl(resolved, side)}" alt="" draggable="false" decoding="async"></span>`;
}
