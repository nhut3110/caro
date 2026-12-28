export {
  SKINS,
  SKIN_CATS,
  skinById,
  markHTML,
  mountSkinDefs,
  preloadSkin,
} from "./skins.js";

export const THEMES = [
  {
    id: "classic",
    name: "Cổ điển",
    cat: "Cơ bản",
    tag: "Mây trời · Ánh nắng",
    metaColor: "#5aa0ea",
    swatch: ["#5aa0ea", "#ffffff", "#c4dcf5", "#2679f5"],
    bg: "/themes/classic-bg.webp",
    board: "/themes/classic-board.webp",
    ambient: "classic",
  },
  {
    id: "noel",
    name: "Giáng Sinh",
    cat: "Lễ hội",
    tag: "Cực quang · Băng tuyết",
    metaColor: "#092638",
    swatch: ["#0d3748", "#cfeaf9", "#74b9d8", "#ef4444"],
    bg: "/themes/noel-bg.webp",
    board: "/themes/noel-board.webp",
    ambient: "noel",
  },
  {
    id: "tet",
    name: "Tết Nguyên Đán",
    cat: "Lễ hội",
    tag: "Hoàng cung · Đèn lồng",
    metaColor: "#8c1a1c",
    swatch: ["#b82428", "#f8e4b0", "#ce8d36", "#facc15"],
    bg: "/themes/tet-bg.webp",
    board: "/themes/tet-board.webp",
    ambient: "tet",
  },
  {
    id: "sakura",
    name: "Hoa Anh Đào",
    cat: "Mùa Xuân",
    tag: "Cầu Kyoto · Giấy Washi",
    metaColor: "#f0b8d4",
    swatch: ["#f3bad6", "#fadded", "#df8db1", "#e11d74"],
    bg: "/themes/sakura-bg.webp",
    board: "/themes/sakura-board.webp",
    ambient: "sakura",
  },
  {
    id: "autumn",
    name: "Thu Lá Đỏ",
    cat: "Mùa Thu",
    tag: "Rừng phong · Gỗ Kaya",
    metaColor: "#c45b28",
    swatch: ["#d9783c", "#e5b87c", "#9f642e", "#ea580c"],
    bg: "/themes/autumn-bg.webp",
    board: "/themes/autumn-board.webp",
    ambient: "autumn",
  },
  {
    id: "rain",
    name: "Đêm Mưa Rào",
    cat: "Thời tiết",
    tag: "Kính mưa · Neon phố đêm",
    metaColor: "#0a172c",
    swatch: ["#0f2440", "#102440", "#2c5b8c", "#38bdf8"],
    bg: "/themes/rain-bg.webp",
    board: "/themes/rain-board.webp",
    ambient: "rain",
  },
  {
    id: "sunset",
    name: "Hoàng Hôn",
    cat: "Mùa Hè",
    tag: "Biển vàng · Nắng san hô",
    metaColor: "#e88472",
    swatch: ["#f29678", "#fcd2b8", "#de8a6e", "#e11d48"],
    bg: "/themes/sunset-bg.webp",
    board: "/themes/sunset-board.webp",
    ambient: "sunset",
  },
  {
    id: "arcane",
    name: "Ma Thuật",
    cat: "Ma thuật",
    tag: "Thiên văn · Tinh vân",
    metaColor: "#110a2a",
    swatch: ["#1b103d", "#1e1242", "#5b41a6", "#c084fc"],
    bg: "/themes/arcane-bg.webp",
    board: "/themes/arcane-board.webp",
    ambient: "arcane",
  },
];

export const themeById = (id) => THEMES.find((t) => t.id === id) ?? THEMES[0];

const loadedThemes = new Set();
export function preloadTheme(id) {
  const th = themeById(id);
  if (loadedThemes.has(th.id) || typeof Image === "undefined") return;
  loadedThemes.add(th.id);
  for (const src of [th.bg, th.board]) {
    if (!src) continue;
    const im = new Image();
    im.decoding = "async";
    im.src = src;
  }
}
