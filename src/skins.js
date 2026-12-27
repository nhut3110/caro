// 28 Handcrafted SSS-tier Skin Pairs (54 bespoke SVG artworks + classic basic)
// Concise 1-line titles & uniform bounding boxes for crisp card alignment.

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
    id: "phoebedoro",
    name: "Phoebe & Doro",
    pair: "Phoebe Chubby · Doro",
    cat: "meme",
    fx: "kawaii",
    loseEffect: "cloud",
    sound: { x: 784, o: 622, style: "bubbly" },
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

export const skinById = (id) => SKINS.find((s) => s.id === id) ?? SKINS.find((s) => s.id === "basic");

// Shared global SVG gradients injected once into document.body (zero duplicate IDs!)
const SHARED_DEFS = `<svg id="skin-defs" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">
<defs>
  <linearGradient id="sk-neon-x" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#80f8ff"/><stop offset="50%" stop-color="#00d8ff"/><stop offset="100%" stop-color="#2563eb"/></linearGradient>
  <linearGradient id="sk-neon-o" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff9cf5"/><stop offset="50%" stop-color="#f43f9c"/><stop offset="100%" stop-color="#9333ea"/></linearGradient>
  <linearGradient id="sk-arc-x" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff0a6"/><stop offset="45%" stop-color="#f5b82e"/><stop offset="100%" stop-color="#2563eb"/></linearGradient>
  <linearGradient id="sk-arc-o" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0abfc"/><stop offset="55%" stop-color="#a855f7"/><stop offset="100%" stop-color="#4c1d95"/></linearGradient>
  <linearGradient id="sk-ice-x" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0f7ff"/><stop offset="45%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0369a1"/></linearGradient>
  <linearGradient id="sk-ice-o" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0f9ff"/><stop offset="45%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#0284c7"/></linearGradient>
  <linearGradient id="sk-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff8b0"/><stop offset="45%" stop-color="#facc15"/><stop offset="100%" stop-color="#d97706"/></linearGradient>
  <linearGradient id="sk-pink" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe0ee"/><stop offset="50%" stop-color="#ff7eb3"/><stop offset="100%" stop-color="#db2777"/></linearGradient>
  <linearGradient id="sk-red" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff7b7b"/><stop offset="50%" stop-color="#ef4444"/><stop offset="100%" stop-color="#991b1b"/></linearGradient>
  <linearGradient id="sk-pumpkin" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fdba74"/><stop offset="48%" stop-color="#f97316"/><stop offset="100%" stop-color="#c2410c"/></linearGradient>
  <linearGradient id="sk-ghost" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="70%" stop-color="#e0e7ff"/><stop offset="100%" stop-color="#c7d2fe"/></linearGradient>
  <linearGradient id="sk-flm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="48%" stop-color="#f97316"/><stop offset="100%" stop-color="#dc2626"/></linearGradient>
  <linearGradient id="sk-moon" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0e7ff"/><stop offset="45%" stop-color="#818cf8"/><stop offset="100%" stop-color="#4338ca"/></linearGradient>
  <linearGradient id="sk-ufo" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#86efac"/><stop offset="50%" stop-color="#22c55e"/><stop offset="100%" stop-color="#15803d"/></linearGradient>
  <linearGradient id="sk-sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#93c5fd"/><stop offset="50%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient>
  <linearGradient id="sk-octo" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e879f9"/><stop offset="55%" stop-color="#a855f7"/><stop offset="100%" stop-color="#6b21a8"/></linearGradient>
  <linearGradient id="sk-boba" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fde6c4"/><stop offset="55%" stop-color="#d99b66"/><stop offset="100%" stop-color="#92542b"/></linearGradient>
  <linearGradient id="sk-matcha" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#dcfce7"/><stop offset="55%" stop-color="#86efac"/><stop offset="100%" stop-color="#22c55e"/></linearGradient>
  <linearGradient id="sk-blonde" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff8cc"/><stop offset="55%" stop-color="#fde08d"/><stop offset="100%" stop-color="#eab354"/></linearGradient>
  <linearGradient id="sk-doro" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe4f2"/><stop offset="55%" stop-color="#f9a8d4"/><stop offset="100%" stop-color="#ec4899"/></linearGradient>
  <linearGradient id="sk-capy" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d6a374"/><stop offset="55%" stop-color="#b07546"/><stop offset="100%" stop-color="#7c4a24"/></linearGradient>
</defs>
</svg>`;

export function mountSkinDefs() {
  if (document.getElementById("skin-defs")) return;
  document.body.insertAdjacentHTML("afterbegin", SHARED_DEFS);
}

const PIECE_SVGS = {
  // ---- VIRAL MEME & ANIME PAIRS ----
  phoebedoro: {
    // Phoebe Chubby (Fibi Chubi) — iconic blue/gold acolyte hat, blonde hair, ultra-squishy chubby cheeks!
    x: `<svg viewBox="0 0 64 64" fill="none">
      <!-- Blonde back hair -->
      <path d="M12 31 C11 45 14 54 20 56 H44 C50 54 53 45 52 31 Z" fill="url(#sk-blonde)" stroke="#b47824" stroke-width="2" stroke-linejoin="round"/>
      <!-- Ultra-squishy chubby face -->
      <path d="M13 36 C13 24 21 20 32 20 C43 20 51 24 51 36 C51 48 45 54 32 54 C19 54 13 48 13 36Z" fill="#fff1e6" stroke="#c28562" stroke-width="2"/>
      <!-- Puffy chubby cheeks highlights -->
      <ellipse cx="18.5" cy="43.5" rx="5.5" ry="3.8" fill="#fda4af" opacity=".68"/>
      <ellipse cx="45.5" cy="43.5" rx="5.5" ry="3.8" fill="#fda4af" opacity=".68"/>
      <!-- Blonde bangs -->
      <path d="M13 33 C14 21 22 17 32 17 C42 17 50 21 51 33 C47 28 43 27 40 31 C37 25 33 25 32 30 C30 25 26 26 24 31 C20 27 16 28 13 33Z" fill="url(#sk-blonde)" stroke="#b47824" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Blue & gold acolyte beret/hat -->
      <path d="M9 24 C12 10 22 6 32 6 C42 6 52 10 55 24 Q32 20 9 24Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2" stroke-linejoin="round"/>
      <path d="M11 23 Q32 18 53 23" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M32 9 L34 13.5 L38.5 15 L34 16.5 L32 21 L30 16.5 L25.5 15 L30 13.5 Z" fill="#fef08a"/>
      <!-- Huge sparkling blue-violet eyes -->
      <ellipse cx="23.5" cy="37.5" rx="4.2" ry="4.6" fill="#2563eb" stroke="#1e1b4b" stroke-width="1.4"/>
      <ellipse cx="40.5" cy="37.5" rx="4.2" ry="4.6" fill="#2563eb" stroke="#1e1b4b" stroke-width="1.4"/>
      <circle cx="22.3" cy="35.8" r="1.6" fill="#ffffff"/><circle cx="39.3" cy="35.8" r="1.6" fill="#ffffff"/>
      <circle cx="24.6" cy="39.2" r="1" fill="#93c5fd"/><circle cx="41.6" cy="39.2" r="1" fill="#93c5fd"/>
      <!-- Tiny squishy ':3' mouth -->
      <path d="M29 44 Q30.5 46.2 32 44.5 Q33.5 46.2 35 44" stroke="#9a5b44" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
    // Doro (Dororong) — iconic pink hair with side locks, white bow, vacant smug lavender eyes & white gremlin body!
    o: `<svg viewBox="0 0 64 64" fill="none">
      <!-- Iconic white gremlin blob body & stubby paws -->
      <path d="M18 48 C18 42 46 42 46 48 L48 56 H40 V52 H24 V56 H16 Z" fill="#ffffff" stroke="#9d174d" stroke-width="2" stroke-linejoin="round"/>
      <!-- Long pastel pink back hair + flared side-wings -->
      <path d="M9 36 C9 19 19 10 32 10 C45 10 55 19 55 36 C55 44 50 48 45 47 H19 C14 48 9 44 9 36Z" fill="url(#sk-doro)" stroke="#be185d" stroke-width="2"/>
      <!-- Iconic top bun & white/gold ribbon -->
      <circle cx="32" cy="11" r="6" fill="#f9a8d4" stroke="#be185d" stroke-width="1.8"/>
      <path d="M24 14 L32 16 L40 14 L38 19 L32 17.5 L26 19 Z" fill="#ffffff" stroke="#be185d" stroke-width="1.4" stroke-linejoin="round"/>
      <!-- Round chibi face -->
      <ellipse cx="32" cy="33" rx="16.5" ry="14" fill="#fff5f2" stroke="#c08497" stroke-width="1.8"/>
      <!-- Pink parted bangs -->
      <path d="M16 28 C18 19 25 16 32 16 C39 16 46 19 48 28 C44 24 39 24 36 28 C34 22 30 22 28 28 C25 24 20 24 16 28Z" fill="url(#sk-doro)" stroke="#be185d" stroke-width="1.6" stroke-linejoin="round"/>
      <!-- Wide iconic Doro lavender eyes (vacant/smug!) -->
      <ellipse cx="24" cy="33.5" rx="4.4" ry="4.2" fill="#a855f7" stroke="#3b0764" stroke-width="1.4"/>
      <ellipse cx="40" cy="33.5" rx="4.4" ry="4.2" fill="#a855f7" stroke="#3b0764" stroke-width="1.4"/>
      <circle cx="24" cy="33.5" r="1.8" fill="#3b0764"/><circle cx="40" cy="33.5" r="1.8" fill="#3b0764"/>
      <circle cx="22.4" cy="32" r="1.3" fill="#ffffff"/><circle cx="38.4" cy="32" r="1.3" fill="#ffffff"/>
      <ellipse cx="19" cy="37.5" rx="2.8" ry="1.6" fill="#f472b6" opacity=".6"/>
      <ellipse cx="45" cy="37.5" rx="2.8" ry="1.6" fill="#f472b6" opacity=".6"/>
      <!-- Smug Doro wide smile -->
      <path d="M26 39.5 Q32 43.8 38 39.5" stroke="#831843" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  },

  gugugaga: {
    // Gugugaga Penguin Chibi (Endmin penguin coat: black cloak, crisp white trim, bright yellow collar/accents!)
    x: `<svg viewBox="0 0 64 64" fill="none">
      <!-- Black penguin-like chibi coat body -->
      <path d="M13 42 C13 24 20 11 32 11 C44 11 51 24 51 42 C51 53 43 57 32 57 C21 57 13 53 13 42Z" fill="#1e293b" stroke="#0f172a" stroke-width="2.2"/>
      <!-- Little flapping penguin sleeves -->
      <ellipse cx="11" cy="43" rx="4.5" ry="7.5" transform="rotate(24 11 43)" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
      <ellipse cx="53" cy="43" rx="4.5" ry="7.5" transform="rotate(-24 53 43)" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
      <!-- White inner front & bright yellow trim (iconic Endmin penguin look!) -->
      <path d="M20 42 C20 35 44 35 44 42 C44 51 39 55 32 55 C25 55 20 51 20 42Z" fill="#f8fafc"/>
      <path d="M19 40 L32 45 L45 40" stroke="#facc15" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Round innocent chibi face inside hood -->
      <ellipse cx="32" cy="29" rx="14.5" ry="12" fill="#fff1e6" stroke="#334155" stroke-width="1.8"/>
      <!-- Dark hair & yellow hairpin visor on hood -->
      <path d="M18 26 C20 18 44 18 46 26 C42 22 36 22 32 25 C28 22 22 22 18 26Z" fill="#334155"/>
      <rect x="23" y="13" width="18" height="4.5" rx="2.2" fill="#facc15" stroke="#0f172a" stroke-width="1.3"/>
      <!-- Wide 'gugugaga' innocent round eyes + pouting cheeks -->
      <circle cx="25.5" cy="30" r="3.1" fill="#0f172a"/><circle cx="38.5" cy="30" r="3.1" fill="#0f172a"/>
      <circle cx="24.5" cy="28.8" r="1.2" fill="#ffffff"/><circle cx="37.5" cy="28.8" r="1.2" fill="#ffffff"/>
      <ellipse cx="21" cy="33.5" rx="2.6" ry="1.6" fill="#fda4af" opacity=".8"/>
      <ellipse cx="43" cy="33.5" rx="2.6" ry="1.6" fill="#fda4af" opacity=".8"/>
      <ellipse cx="32" cy="34.5" rx="2.5" ry="2" fill="#f97316"/>
    </svg>`,
    // Chill Capybara with Tangerine on Head!
    o: `<svg viewBox="0 0 64 64" fill="none">
      <!-- Tiny ears -->
      <ellipse cx="18" cy="24" rx="5" ry="6" transform="rotate(-18 18 24)" fill="#8c562c" stroke="#5c3518" stroke-width="2"/>
      <ellipse cx="46" cy="24" rx="5" ry="6" transform="rotate(18 46 24)" fill="#8c562c" stroke="#5c3518" stroke-width="2"/>
      <!-- Round blocky chill Capybara head -->
      <rect x="11" y="21" width="42" height="34" rx="16" fill="url(#sk-capy)" stroke="#5c3518" stroke-width="2.2"/>
      <!-- Snout -->
      <ellipse cx="32" cy="43" rx="13.5" ry="9" fill="#9a6337"/>
      <!-- Half-closed ultra-chill zen eyes -->
      <path d="M19 33 H27 M37 33 H45" stroke="#291509" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M29 41 L32 43.5 L35 41 M32 43.5 V47" stroke="#291509" stroke-width="2" stroke-linecap="round"/>
      <!-- Iconic little orange tangerine balanced on head! -->
      <circle cx="32" cy="14.5" r="7.5" fill="#f97316" stroke="#9a3412" stroke-width="1.8"/>
      <circle cx="29.5" cy="12" r="2" fill="#fed7aa" opacity=".8"/>
      <path d="M32 7 Q38 4 40 8 Q35 10 32 7Z" fill="#22c55e" stroke="#15803d" stroke-width="1.2"/>
    </svg>`,
  },

  pepedoge: {
    // Classic Discord Smug Pepe Frog
    x: `<svg viewBox="0 0 64 64" fill="none">
      <ellipse cx="22" cy="21" rx="9" ry="7.5" fill="#5da644" stroke="#265419" stroke-width="2.2"/>
      <ellipse cx="42" cy="21" rx="9" ry="7.5" fill="#5da644" stroke="#265419" stroke-width="2.2"/>
      <ellipse cx="32" cy="37" rx="22" ry="17" fill="#5da644" stroke="#265419" stroke-width="2.2"/>
      <!-- Heavy-lidded iconic Pepe eyes -->
      <ellipse cx="22.5" cy="24" rx="7" ry="4.5" fill="#ffffff" stroke="#265419" stroke-width="1.6"/>
      <ellipse cx="41.5" cy="24" rx="7" ry="4.5" fill="#ffffff" stroke="#265419" stroke-width="1.6"/>
      <circle cx="24" cy="24.5" r="2.6" fill="#0f172a"/><circle cx="43" cy="24.5" r="2.6" fill="#0f172a"/>
      <path d="M15 22 Q22.5 20 30 23 M34 23 Q41.5 20 49 22" stroke="#265419" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Iconic wide Pepe lips -->
      <path d="M14 41 Q32 49 50 41 Q32 43 14 41Z" fill="#c96f53" stroke="#6b2e1b" stroke-width="2" stroke-linejoin="round"/>
    </svg>`,
    // Classic Golden Shiba Doge Meme
    o: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M13 28 L15 9 L28 19 Z" fill="#eab354" stroke="#8a5612" stroke-width="2" stroke-linejoin="round"/>
      <path d="M51 28 L49 9 L36 19 Z" fill="#eab354" stroke="#8a5612" stroke-width="2" stroke-linejoin="round"/>
      <path d="M16 24 L17 14 L24 19 Z" fill="#fde6c4"/><path d="M48 24 L47 14 L40 19 Z" fill="#fde6c4"/>
      <ellipse cx="32" cy="36" rx="21" ry="18.5" fill="#f3c46b" stroke="#8a5612" stroke-width="2.2"/>
      <ellipse cx="32" cy="43" rx="15" ry="11" fill="#fff9eb"/>
      <!-- Raised meme eyebrow & classic side-eye -->
      <ellipse cx="23" cy="26" rx="3" ry="1.6" fill="#fff9eb"/><ellipse cx="41" cy="25" rx="3" ry="1.6" fill="#fff9eb"/>
      <circle cx="24" cy="32" r="3.4" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
      <circle cx="40" cy="32" r="3.4" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
      <circle cx="22.8" cy="32" r="2" fill="#0f172a"/><circle cx="38.8" cy="32" r="2" fill="#0f172a"/>
      <ellipse cx="32" cy="39.5" rx="4.2" ry="3" fill="#1e293b"/>
      <path d="M26 45 Q32 48.5 38 45" stroke="#5c3518" stroke-width="2.1" stroke-linecap="round"/>
    </svg>`,
  },

  loopycapoo: {
    // Viral Pink Beaver Loopy (single cute bucktooth + pink tuft!)
    x: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="15" cy="24" r="6" fill="#f9a8d4" stroke="#be185d" stroke-width="2"/>
      <circle cx="49" cy="24" r="6" fill="#f9a8d4" stroke="#be185d" stroke-width="2"/>
      <!-- Signature top hair curl -->
      <path d="M30 14 Q32 6 37 11 Q34 15 32 16" stroke="#be185d" stroke-width="3" stroke-linecap="round" fill="none"/>
      <ellipse cx="32" cy="36" rx="20" ry="18.5" fill="#fbcfe8" stroke="#be185d" stroke-width="2.2"/>
      <!-- Cute round eyes + rosy cheeks -->
      <circle cx="24" cy="32" r="2.5" fill="#1e293b"/><circle cx="40" cy="32" r="2.5" fill="#1e293b"/>
      <ellipse cx="18" cy="37" rx="3.4" ry="2.2" fill="#f472b6" opacity=".75"/>
      <ellipse cx="46" cy="37" rx="3.4" ry="2.2" fill="#f472b6" opacity=".75"/>
      <!-- Loopy oval nose & iconic single bucktooth! -->
      <ellipse cx="32" cy="36.5" rx="4.5" ry="3.2" fill="#e11d74"/>
      <path d="M25 42.5 Q32 46 39 42.5" stroke="#831843" stroke-width="2" stroke-linecap="round"/>
      <rect x="29.5" y="43.5" width="5" height="5.5" rx="1.2" fill="#ffffff" stroke="#831843" stroke-width="1.6"/>
    </svg>`,
    // Round Sky-Blue Bugcat Capoo-style Chubby Cat!
    o: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M14 27 L16 11 L27 19 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M50 27 L48 11 L37 19 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.2" stroke-linejoin="round"/>
      <ellipse cx="32" cy="37" rx="22" ry="18" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.2"/>
      <!-- Forehead stripes -->
      <path d="M28 20 V25 M32 19 V26 M36 20 V25" stroke="#1d4ed8" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Super expressive cute wide eyes & big ':3' cat grin -->
      <circle cx="22" cy="35" r="2.9" fill="#0f172a"/><circle cx="42" cy="35" r="2.9" fill="#0f172a"/>
      <ellipse cx="16.5" cy="39" rx="3.2" ry="2" fill="#fda4af" opacity=".85"/>
      <ellipse cx="47.5" cy="39" rx="3.2" ry="2" fill="#fda4af" opacity=".85"/>
      <path d="M24 38 Q28 43 32 38 Q36 43 40 38" stroke="#0f172a" stroke-width="2.3" stroke-linecap="round"/>
      <!-- Tiny stubby paws -->
      <ellipse cx="22" cy="54" rx="4" ry="2.5" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
      <ellipse cx="42" cy="54" rx="4" ry="2.5" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
    </svg>`,
  },

  animeclash: {
    // Anime White-Haired Azure Infinity Eye (Six Eyes motif)
    x: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="24" fill="#0f172a" stroke="#38bdf8" stroke-width="2.6"/>
      <path d="M12 32 Q32 12 52 32 Q32 52 12 32Z" fill="#e0f7ff" stroke="#38bdf8" stroke-width="2.2"/>
      <circle cx="32" cy="32" r="11" fill="url(#sk-neon-x)" stroke="#1e3a8a" stroke-width="1.8"/>
      <circle cx="32" cy="32" r="5" fill="#0f172a"/>
      <circle cx="28" cy="28" r="2.6" fill="#ffffff"/>
      <circle cx="36" cy="35" r="1.6" fill="#bae6fd"/>
      <path d="M14 21 L22 14 M50 21 L42 14 M32 9 V14" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
    // Crimson Cursed King Marks / Eyes Motif
    o: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="24" fill="#1f0a12" stroke="#ef4444" stroke-width="2.6"/>
      <!-- Iconic twin cursed marks & blazing crimson eyes -->
      <path d="M16 20 Q24 25 29 20 M48 20 Q40 25 35 20" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M13 31 Q22 25 29 32 Q22 36 13 31Z" fill="#ef4444" stroke="#fef08a" stroke-width="1.2"/>
      <path d="M51 31 Q42 25 35 32 Q42 36 51 31Z" fill="#ef4444" stroke="#fef08a" stroke-width="1.2"/>
      <path d="M18 40 Q24 37 28 41 Q24 44 18 40Z" fill="#dc2626"/>
      <path d="M46 40 Q40 37 36 41 Q40 44 46 40Z" fill="#dc2626"/>
      <path d="M23 49 Q32 45 41 49" stroke="#f87171" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
  },

  discordblob: {
    // Discord Hyper Starry-Eyed Yellow Blob
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M11 42 C11 20 19 11 32 11 C45 11 53 20 53 42 C53 52 45 55 32 55 C19 55 11 52 11 42Z" fill="url(#sk-gold)" stroke="#b45309" stroke-width="2.4"/>
      <path d="M23 23 L25 28 L30 30 L25 32 L23 37 L21 32 L16 30 L21 28 Z" fill="#1e293b"/>
      <path d="M41 23 L43 28 L48 30 L43 32 L41 37 L39 32 L34 30 L39 28 Z" fill="#1e293b"/>
      <circle cx="23" cy="30" r="1.8" fill="#fef08a"/><circle cx="41" cy="30" r="1.8" fill="#fef08a"/>
      <ellipse cx="17" cy="38" rx="3.4" ry="2.2" fill="#fb7185" opacity=".75"/>
      <ellipse cx="47" cy="38" rx="3.4" ry="2.2" fill="#fb7185" opacity=".75"/>
      <path d="M23 41 Q32 52 41 41 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8" stroke-linejoin="round"/>
    </svg>`,
    // Viral Crying Cat Meme Emoji
    o: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M13 28 L15 11 L28 20 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2" stroke-linejoin="round"/>
      <path d="M51 28 L49 11 L36 20 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="32" cy="37" rx="20" ry="18" fill="#f1f5f9" stroke="#475569" stroke-width="2.2"/>
      <!-- Giant glossy teary meme eyes! -->
      <circle cx="23" cy="34" r="6.5" fill="#1e293b"/>
      <circle cx="41" cy="34" r="6.5" fill="#1e293b"/>
      <circle cx="21" cy="31.5" r="2.6" fill="#ffffff"/><circle cx="39" cy="31.5" r="2.6" fill="#ffffff"/>
      <circle cx="25.5" cy="36.5" r="1.8" fill="#7dd3fc"/><circle cx="43.5" cy="36.5" r="1.8" fill="#7dd3fc"/>
      <!-- Waterfalls of tears -->
      <path d="M19 40 C17 45 18 49 21 49 C23 49 24 45 22 40Z" fill="#38bdf8"/>
      <path d="M45 40 C47 45 46 49 43 49 C41 49 40 45 42 40Z" fill="#38bdf8"/>
      <!-- Trembling sad mouth -->
      <path d="M27 46 Q32 42.5 37 46" stroke="#334155" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
  },

  // ---- X · O Stylized ----
  neon: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <g stroke-linecap="round">
        <path d="M13 13L51 51M51 13L13 51" stroke="#00d8ff" stroke-width="15" opacity=".28"/>
        <path d="M13 13L51 51M51 13L13 51" stroke="url(#sk-neon-x)" stroke-width="9.5"/>
        <path d="M15 15L49 49M49 15L15 49" stroke="#ecfeff" stroke-width="2.8"/>
      </g>
      <circle cx="32" cy="32" r="4.5" fill="#fff"/>
      <circle cx="13" cy="13" r="2.4" fill="#b5fbff"/><circle cx="51" cy="51" r="2.4" fill="#b5fbff"/>
      <circle cx="51" cy="13" r="2.4" fill="#b5fbff"/><circle cx="13" cy="51" r="2.4" fill="#b5fbff"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="21" stroke="#f43f9c" stroke-width="14" opacity=".28"/>
      <circle cx="32" cy="32" r="21" stroke="url(#sk-neon-o)" stroke-width="9"/>
      <circle cx="32" cy="32" r="21" stroke="#ffe4fb" stroke-width="2.4" stroke-dasharray="22 9 7 9" stroke-linecap="round"/>
      <circle cx="32" cy="11" r="2.8" fill="#fff"/><circle cx="32" cy="53" r="2.8" fill="#fff"/>
    </svg>`,
  },
  arcane: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M10 10L21 15L32 25L43 15L54 10L49 21L39 32L49 43L54 54L43 49L32 39L21 49L10 54L15 43L25 32L15 21Z" fill="url(#sk-arc-x)" stroke="#1e3a8a" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M16 16L48 48M48 16L16 48" stroke="#fff7c2" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M32 22L38 32L32 42L26 32Z" fill="#fff9d6" stroke="#b45309" stroke-width="1.6"/>
      <circle cx="32" cy="32" r="2.6" fill="#38bdf8"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="22" stroke="url(#sk-arc-o)" stroke-width="8.5"/>
      <circle cx="32" cy="32" r="22" stroke="#f5d0fe" stroke-width="1.9" stroke-dasharray="5 5"/>
      <circle cx="32" cy="32" r="14" stroke="#facc15" stroke-width="1.8"/>
      <path d="M32 6L34.5 11.5L40 14L34.5 16.5L32 22L29.5 16.5L24 14L29.5 11.5Z" fill="#fef08a" stroke="#a16207" stroke-width="1.2" transform="translate(0,-3) scale(.65)" transform-origin="32 14"/>
      <circle cx="12" cy="32" r="2.5" fill="#fde047"/><circle cx="52" cy="32" r="2.5" fill="#fde047"/>
      <circle cx="32" cy="54" r="2.5" fill="#fde047"/>
    </svg>`,
  },
  frost: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M10 10L24 15L32 23L40 15L54 10L49 24L41 32L49 40L54 54L40 49L32 41L24 49L10 54L15 40L23 32L15 24Z" fill="url(#sk-ice-x)" stroke="#0369a1" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M14 14L50 50M50 14L14 50" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M32 24L40 32L32 40L24 32Z" fill="#e0f7ff" stroke="#38bdf8" stroke-width="1.8"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="20" stroke="url(#sk-ice-o)" stroke-width="8.5"/>
      <circle cx="32" cy="32" r="20" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="12 6"/>
      <g fill="#e0f7ff" stroke="#0284c7" stroke-width="1.5" stroke-linejoin="round">
        <polygon points="32,5 36,14 32,17 28,14"/>
        <polygon points="32,5 36,14 32,17 28,14" transform="rotate(60 32 32)"/>
        <polygon points="32,5 36,14 32,17 28,14" transform="rotate(120 32 32)"/>
        <polygon points="32,5 36,14 32,17 28,14" transform="rotate(180 32 32)"/>
        <polygon points="32,5 36,14 32,17 28,14" transform="rotate(240 32 32)"/>
        <polygon points="32,5 36,14 32,17 28,14" transform="rotate(300 32 32)"/>
      </g>
    </svg>`,
  },

  // ---- Festival ----
  noel: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M13 30 C13 13 32 7 46 16 L54 22 L47 28 C44 21 38 19 32 19 C22 19 16 25 13 30Z" fill="url(#sk-red)" stroke="#991b1b" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="53" cy="23" r="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/>
      <circle cx="32" cy="36" r="17" fill="#ffe0c2" stroke="#c27a4e" stroke-width="1.8"/>
      <path d="M14 37 C14 50 22 57 32 57 C42 57 50 50 50 37 C46 42 40 42 32 42 C24 42 18 42 14 37Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
      <rect x="12" y="23" width="40" height="8" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/>
      <circle cx="25" cy="34" r="2.4" fill="#1e293b"/><circle cx="39" cy="34" r="2.4" fill="#1e293b"/>
      <circle cx="20.5" cy="37.5" r="2.8" fill="#fca5a5" opacity=".75"/><circle cx="43.5" cy="37.5" r="2.8" fill="#fca5a5" opacity=".75"/>
      <ellipse cx="32" cy="37.5" rx="3.4" ry="2.6" fill="#ef4444"/>
      <path d="M23 41 Q27.5 45 32 41 Q36.5 45 41 41" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M21 21 L15 8 M17 13 L10 13 M19 16 L24 10" stroke="#78350f" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M43 21 L49 8 M47 13 L54 13 M45 16 L40 10" stroke="#78350f" stroke-width="3.6" stroke-linecap="round"/>
      <ellipse cx="14" cy="28" rx="6.5" ry="4" transform="rotate(-22 14 28)" fill="#b45309" stroke="#78350f" stroke-width="1.6"/>
      <ellipse cx="50" cy="28" rx="6.5" ry="4" transform="rotate(22 50 28)" fill="#b45309" stroke="#78350f" stroke-width="1.6"/>
      <ellipse cx="32" cy="37" rx="18" ry="17" fill="#c77d3b" stroke="#78350f" stroke-width="2"/>
      <ellipse cx="32" cy="43" rx="12" ry="9" fill="#fde6c4"/>
      <circle cx="25" cy="33" r="2.6" fill="#1e293b"/><circle cx="39" cy="33" r="2.6" fill="#1e293b"/>
      <circle cx="24.2" cy="32.2" r="0.9" fill="#fff"/><circle cx="38.2" cy="32.2" r="0.9" fill="#fff"/>
      <circle cx="32" cy="40" r="5" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>
      <circle cx="30.4" cy="38.4" r="1.6" fill="#fecaca"/>
      <path d="M27.5 47 Q32 50.5 36.5 47" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  },
  halloween: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M32 16 C32 10 36 7 39 8" stroke="#15803d" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M25 14 Q32 18 39 14" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="20" cy="36" rx="12" ry="18" fill="#ea580c" stroke="#7c2d12" stroke-width="2"/>
      <ellipse cx="44" cy="36" rx="12" ry="18" fill="#ea580c" stroke="#7c2d12" stroke-width="2"/>
      <ellipse cx="32" cy="36" rx="14" ry="19" fill="url(#sk-pumpkin)" stroke="#7c2d12" stroke-width="2"/>
      <polygon points="21,28 28,33 19,35" fill="#fef08a" stroke="#92400e" stroke-width="1"/>
      <polygon points="43,28 36,33 45,35" fill="#fef08a" stroke="#92400e" stroke-width="1"/>
      <polygon points="32,34 34.5,38 29.5,38" fill="#fef08a"/>
      <path d="M19 42 L24 46 L28 43 L32 47 L36 43 L40 46 L45 42 Q39 51 32 51 Q25 51 19 42Z" fill="#fef08a" stroke="#92400e" stroke-width="1.2" stroke-linejoin="round"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M14 54 V31 C14 17 22 9 32 9 C42 9 50 17 50 31 V54 L43 49 L37 55 L32 49 L27 55 L21 49 Z" fill="url(#sk-ghost)" stroke="#6366f1" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M20 19 Q24 14 31 13" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="25" cy="30" rx="3" ry="3.8" fill="#1e1b4b"/><ellipse cx="39" cy="30" rx="3" ry="3.8" fill="#1e1b4b"/>
      <circle cx="24" cy="28.6" r="1.1" fill="#fff"/><circle cx="38" cy="28.6" r="1.1" fill="#fff"/>
      <ellipse cx="19.5" cy="34.5" rx="3" ry="1.8" fill="#f472b6" opacity=".65"/>
      <ellipse cx="44.5" cy="34.5" rx="3" ry="1.8" fill="#f472b6" opacity=".65"/>
      <ellipse cx="32" cy="36.5" rx="3.5" ry="4.2" fill="#312e81"/>
      <path d="M29.8 39 Q32 40.5 34.2 39" stroke="#fb7185" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
  },
  tet: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <g transform="translate(32,32)" fill="url(#sk-gold)" stroke="#b45309" stroke-width="2">
        <circle cx="0" cy="-14" r="10.5"/><circle cx="13.3" cy="-4.3" r="10.5"/><circle cx="8.2" cy="11.3" r="10.5"/>
        <circle cx="-8.2" cy="11.3" r="10.5"/><circle cx="-13.3" cy="-4.3" r="10.5"/>
      </g>
      <g stroke="#dc2626" stroke-width="1.8" stroke-linecap="round">
        <line x1="32" y1="32" x2="32" y2="22"/><line x1="32" y1="32" x2="41" y2="28"/>
        <line x1="32" y1="32" x2="38" y2="40"/><line x1="32" y1="32" x2="26" y2="40"/>
        <line x1="32" y1="32" x2="23" y2="28"/>
      </g>
      <circle cx="32" cy="32" r="5" fill="#dc2626" stroke="#fef08a" stroke-width="1.8"/>
      <circle cx="32" cy="21" r="1.8" fill="#fef08a"/><circle cx="41.5" cy="28" r="1.8" fill="#fef08a"/>
      <circle cx="38" cy="40.5" r="1.8" fill="#fef08a"/><circle cx="26" cy="40.5" r="1.8" fill="#fef08a"/>
      <circle cx="22.5" cy="28" r="1.8" fill="#fef08a"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <g transform="translate(32,32)" fill="url(#sk-pink)" stroke="#be185d" stroke-width="2" stroke-linejoin="round">
        <path d="M0 -4 C-9 -10 -12 -22 -4 -25 C-1 -26 0 -22 0 -22 C0 -22 1 -26 4 -25 C12 -22 9 -10 0 -4Z"/>
        <path d="M0 -4 C-9 -10 -12 -22 -4 -25 C-1 -26 0 -22 0 -22 C0 -22 1 -26 4 -25 C12 -22 9 -10 0 -4Z" transform="rotate(72)"/>
        <path d="M0 -4 C-9 -10 -12 -22 -4 -25 C-1 -26 0 -22 0 -22 C0 -22 1 -26 4 -25 C12 -22 9 -10 0 -4Z" transform="rotate(144)"/>
        <path d="M0 -4 C-9 -10 -12 -22 -4 -25 C-1 -26 0 -22 0 -22 C0 -22 1 -26 4 -25 C12 -22 9 -10 0 -4Z" transform="rotate(216)"/>
        <path d="M0 -4 C-9 -10 -12 -22 -4 -25 C-1 -26 0 -22 0 -22 C0 -22 1 -26 4 -25 C12 -22 9 -10 0 -4Z" transform="rotate(288)"/>
      </g>
      <circle cx="32" cy="32" r="6" fill="#fef08a" stroke="#db2777" stroke-width="1.8"/>
      <circle cx="32" cy="32" r="2.2" fill="#f59e0b"/>
    </svg>`,
  },
  midautumn: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="24" stroke="#facc15" stroke-width="3.2" fill="#dc262633"/>
      <path d="M32 8 L38.5 23.5 L55 25 L42.5 36 L46.5 52.5 L32 43.5 L17.5 52.5 L21.5 36 L9 25 L25.5 23.5 Z" fill="url(#sk-red)" stroke="#fde047" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M32 15 L36 25 L46 26 L38.5 33 L41 43 L32 37.5 L23 43 L25.5 33 L18 26 L28 25 Z" fill="#fef08a" opacity=".45"/>
      <circle cx="32" cy="32" r="4.5" fill="#fef08a"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="34" r="22" fill="#fef08a" opacity=".28"/>
      <ellipse cx="23" cy="18" rx="5.5" ry="12" transform="rotate(-12 23 18)" fill="#ffffff" stroke="#6366f1" stroke-width="2"/>
      <ellipse cx="23" cy="18" rx="2.6" ry="7.5" transform="rotate(-12 23 18)" fill="#fbcfe8"/>
      <ellipse cx="41" cy="18" rx="5.5" ry="12" transform="rotate(12 41 18)" fill="#ffffff" stroke="#6366f1" stroke-width="2"/>
      <ellipse cx="41" cy="18" rx="2.6" ry="7.5" transform="rotate(12 41 18)" fill="#fbcfe8"/>
      <ellipse cx="32" cy="39" rx="18" ry="16" fill="#ffffff" stroke="#6366f1" stroke-width="2.2"/>
      <circle cx="25" cy="37" r="2.5" fill="#1e1b4b"/><circle cx="39" cy="37" r="2.5" fill="#1e1b4b"/>
      <circle cx="20" cy="41" r="3" fill="#f9a8d4" opacity=".75"/><circle cx="44" cy="41" r="3" fill="#f9a8d4" opacity=".75"/>
      <path d="M29.5 41 L32 43.2 L34.5 41" fill="#f472b6"/>
      <path d="M28 45 Q32 48 36 45" stroke="#4338ca" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
  },

  // ---- Cute Pets ----
  catdog: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M14 28 L15 11 L28 20 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>
      <path d="M50 28 L49 11 L36 20 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>
      <path d="M17 24 L18 15 L25 20 Z" fill="#fbcfe8"/><path d="M47 24 L46 15 L39 20 Z" fill="#fbcfe8"/>
      <ellipse cx="32" cy="37" rx="19" ry="17" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>
      <path d="M28 21 V26 M32 20 V27 M36 21 V26" stroke="#c2410c" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="32" cy="43" rx="11" ry="8" fill="#fff7ed"/>
      <circle cx="24" cy="35" r="2.7" fill="#1e293b"/><circle cx="40" cy="35" r="2.7" fill="#1e293b"/>
      <circle cx="23.2" cy="34" r="1" fill="#fff"/><circle cx="39.2" cy="34" r="1" fill="#fff"/>
      <polygon points="32,42 29,39 35,39" fill="#f43f5e"/>
      <path d="M27 44 Q29.5 47 32 44 Q34.5 47 37 44" stroke="#9a3412" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M10 38 H18 M11 42 H18 M46 38 H54 M46 42 H53" stroke="#9a3412" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M14 29 L11 10 L27 20 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2" stroke-linejoin="round"/>
      <path d="M50 29 L53 10 L37 20 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2" stroke-linejoin="round"/>
      <path d="M16 25 L15 15 L23 20 Z" fill="#dbeafe"/><path d="M48 25 L49 15 L41 20 Z" fill="#dbeafe"/>
      <ellipse cx="32" cy="38" rx="19" ry="17" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>
      <path d="M29 21 C29 31 20 36 16 42 C19 50 25 55 32 55 C39 55 45 50 48 42 C44 36 35 31 35 21 Z" fill="#ffffff"/>
      <circle cx="24" cy="35" r="2.7" fill="#1e293b"/><circle cx="40" cy="35" r="2.7" fill="#1e293b"/>
      <circle cx="23.2" cy="34" r="1" fill="#fff"/><circle cx="39.2" cy="34" r="1" fill="#fff"/>
      <ellipse cx="32" cy="40.5" rx="3.8" ry="2.8" fill="#1e293b"/>
      <path d="M29 45 Q32 51 35 45" fill="#fb7185" stroke="#be123c" stroke-width="1.3"/>
      <path d="M26 44 Q29 47 32 44 Q35 47 38 44" stroke="#1e3a8a" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
  },
  panda: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="16" cy="18" r="8" fill="#1e293b"/><circle cx="48" cy="18" r="8" fill="#1e293b"/>
      <ellipse cx="32" cy="36" rx="20" ry="18" fill="#ffffff" stroke="#1e293b" stroke-width="2.4"/>
      <ellipse cx="23" cy="35" rx="5.8" ry="6.8" transform="rotate(-15 23 35)" fill="#1e293b"/>
      <ellipse cx="41" cy="35" rx="5.8" ry="6.8" transform="rotate(15 41 35)" fill="#1e293b"/>
      <circle cx="24" cy="34" r="2.2" fill="#ffffff"/><circle cx="40" cy="34" r="2.2" fill="#ffffff"/>
      <circle cx="24.5" cy="33.5" r="1" fill="#1e293b"/><circle cx="39.5" cy="33.5" r="1" fill="#1e293b"/>
      <ellipse cx="18" cy="42" rx="3" ry="1.8" fill="#fda4af"/><ellipse cx="46" cy="42" rx="3" ry="1.8" fill="#fda4af"/>
      <ellipse cx="32" cy="41.5" rx="3.6" ry="2.4" fill="#1e293b"/>
      <path d="M28 46 Q32 49.5 36 46" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="16" cy="18" r="8" fill="#f472b6" stroke="#be185d" stroke-width="2"/>
      <circle cx="48" cy="18" r="8" fill="#f472b6" stroke="#be185d" stroke-width="2"/>
      <circle cx="16" cy="18" r="4" fill="#fbcfe8"/><circle cx="48" cy="18" r="4" fill="#fbcfe8"/>
      <ellipse cx="32" cy="36" rx="20" ry="18" fill="url(#sk-pink)" stroke="#be185d" stroke-width="2.2"/>
      <ellipse cx="32" cy="42" rx="10" ry="8" fill="#fff1f7"/>
      <circle cx="24" cy="33" r="2.8" fill="#4c0519"/><circle cx="40" cy="33" r="2.8" fill="#4c0519"/>
      <circle cx="23.2" cy="32" r="1" fill="#fff"/><circle cx="39.2" cy="32" r="1" fill="#fff"/>
      <ellipse cx="32" cy="39.5" rx="3.8" ry="2.8" fill="#be185d"/>
      <path d="M28 45 Q32 48.5 36 45" stroke="#9d174d" stroke-width="1.9" stroke-linecap="round"/>
    </svg>`,
  },
  frogduck: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="20" cy="21" r="9.5" fill="#4ade80" stroke="#15803d" stroke-width="2.2"/>
      <circle cx="44" cy="21" r="9.5" fill="#4ade80" stroke="#15803d" stroke-width="2.2"/>
      <ellipse cx="32" cy="38" rx="21" ry="16" fill="#4ade80" stroke="#15803d" stroke-width="2.2"/>
      <ellipse cx="32" cy="44" rx="14" ry="8" fill="#dcfce7"/>
      <circle cx="20" cy="21" r="5" fill="#ffffff"/><circle cx="44" cy="21" r="5" fill="#ffffff"/>
      <circle cx="20.5" cy="21" r="2.7" fill="#0f172a"/><circle cx="43.5" cy="21" r="2.7" fill="#0f172a"/>
      <circle cx="19.5" cy="20" r="1" fill="#fff"/><circle cx="42.5" cy="20" r="1" fill="#fff"/>
      <ellipse cx="17" cy="37" rx="3.6" ry="2.2" fill="#fda4af"/><ellipse cx="47" cy="37" rx="3.6" ry="2.2" fill="#fda4af"/>
      <path d="M24 38 Q32 45 40 38" stroke="#15803d" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M30 13 Q33 6 37 12 Q40 8 39 15" stroke="#eab308" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <ellipse cx="32" cy="35" rx="20" ry="19" fill="url(#sk-gold)" stroke="#b45309" stroke-width="2.2"/>
      <path d="M19 25 Q24 19 32 19" stroke="#fffbeb" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <circle cx="23.5" cy="32" r="2.8" fill="#1e293b"/><circle cx="40.5" cy="32" r="2.8" fill="#1e293b"/>
      <circle cx="22.6" cy="31" r="1" fill="#fff"/><circle cx="39.6" cy="31" r="1" fill="#fff"/>
      <ellipse cx="18" cy="37" rx="3.2" ry="2" fill="#fb7185" opacity=".65"/><ellipse cx="46" cy="37" rx="3.2" ry="2" fill="#fb7185" opacity=".65"/>
      <ellipse cx="32" cy="40" rx="8.5" ry="5" fill="#f97316" stroke="#9a3412" stroke-width="1.8"/>
      <path d="M25.5 40.5 Q32 43.5 38.5 40.5" stroke="#9a3412" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,
  },
  foxowl: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M12 29 L14 9 L28 21 Z" fill="#f97316" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>
      <path d="M52 29 L50 9 L36 21 Z" fill="#f97316" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>
      <path d="M15 24 L16 14 L24 20 Z" fill="#1e293b"/><path d="M49 24 L48 14 L40 20 Z" fill="#1e293b"/>
      <path d="M10 34 C10 21 20 18 32 18 C44 18 54 21 54 34 C54 44 42 54 32 55 C22 54 10 44 10 34Z" fill="url(#sk-pumpkin)" stroke="#9a3412" stroke-width="2"/>
      <path d="M11 36 Q21 37 28 48 L32 54 L36 48 Q43 37 53 36 C51 45 41 53 32 54 C23 53 13 45 11 36Z" fill="#fff7ed"/>
      <path d="M21 34 Q24 31 27 34" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M37 34 Q40 31 43 34" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="32,48 28.5,43.5 35.5,43.5" fill="#1e293b"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M14 23 L17 12 L26 19 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2" stroke-linejoin="round"/>
      <path d="M50 23 L47 12 L38 19 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="32" cy="36" rx="20" ry="19" fill="#f8fafc" stroke="#475569" stroke-width="2.2"/>
      <circle cx="24" cy="33" r="8.5" fill="#e0f2fe" stroke="#64748b" stroke-width="1.8"/>
      <circle cx="40" cy="33" r="8.5" fill="#e0f2fe" stroke="#64748b" stroke-width="1.8"/>
      <circle cx="24" cy="33" r="4.8" fill="#facc15" stroke="#a16207" stroke-width="1.2"/>
      <circle cx="40" cy="33" r="4.8" fill="#facc15" stroke="#a16207" stroke-width="1.2"/>
      <circle cx="24" cy="33" r="2.4" fill="#0f172a"/><circle cx="40" cy="33" r="2.4" fill="#0f172a"/>
      <polygon points="32,44 28.5,38 35.5,38" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M23 48 Q26 50 29 48 M35 48 Q38 50 41 48" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
  },

  // ---- Myth & Sci-Fi ----
  sunmoon: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <g stroke="#f59e0b" stroke-width="4.2" stroke-linecap="round">
        <line x1="32" y1="5" x2="32" y2="12"/><line x1="32" y1="52" x2="32" y2="59"/>
        <line x1="5" y1="32" x2="12" y2="32"/><line x1="52" y1="32" x2="59" y2="32"/>
        <line x1="13" y1="13" x2="18" y2="18"/><line x1="46" y1="46" x2="51" y2="51"/>
        <line x1="51" y1="13" x2="46" y2="18"/><line x1="18" y1="46" x2="13" y2="51"/>
      </g>
      <circle cx="32" cy="32" r="16" fill="url(#sk-gold)" stroke="#d97706" stroke-width="2.4"/>
      <circle cx="27" cy="27" r="4" fill="#fffbeb" opacity=".65"/>
      <circle cx="27" cy="31" r="2.1" fill="#78350f"/><circle cx="37" cy="31" r="2.1" fill="#78350f"/>
      <path d="M28 36.5 Q32 40 36 36.5" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M42 12 A21 21 0 1 0 52 44 A16 16 0 1 1 42 12Z" fill="url(#sk-moon)" stroke="#312e81" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M22 22 Q18 32 23 42" stroke="#e0e7ff" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>
      <path d="M44 18 L46.2 23.8 L52 26 L46.2 28.2 L44 34 L41.8 28.2 L36 26 L41.8 23.8 Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.2"/>
      <circle cx="51" cy="14" r="2.2" fill="#fef08a"/>
    </svg>`,
  },
  dragonice: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M34 6 C41 18 52 24 52 38 C52 50 43 58 32 58 C20 58 12 50 12 38 C12 28 19 22 23 14 C25 20 28 21 29 18 C30 13 32 9 34 6Z" fill="url(#sk-flm)" stroke="#991b1b" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M32 24 C38 32 42 36 42 44 C42 50 37.5 54 32 54 C26.5 54 22 50 22 44 C22 37 27 32 32 24Z" fill="#fef08a"/>
      <path d="M32 36 C35 40 36 43 36 46 C36 49 34 51 32 51 C30 51 28 49 28 46 C28 43 29 40 32 36Z" fill="#ffffff"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <polygon points="32,6 49,24 44,54 32,58 20,54 15,24" fill="url(#sk-ice-x)" stroke="#0369a1" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="32,6 41,25 32,58 23,25" fill="#e0f7ff" opacity=".68"/>
      <line x1="15" y1="24" x2="49" y2="24" stroke="#ffffff" stroke-width="2" opacity=".8"/>
      <polygon points="32,18 38,31 32,44 26,31" fill="#ffffff"/>
    </svg>`,
  },
  space: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M19 46 C14 50 13 55 13 55 C13 55 18 54 22 49Z" fill="#f97316"/>
      <path d="M21 44 C17 47 17 51 17 51 C17 51 21 50 24 46Z" fill="#fde047"/>
      <path d="M22 34 L13 38 L19 46 Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M30 42 L26 51 L18 45 Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M53 11 C42 12 31 19 22 33 L31 42 C45 33 52 22 53 11Z" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M53 11 C48 12 43 14 39 17 L47 25 C50 21 52 16 53 11Z" fill="#ef4444"/>
      <circle cx="37" cy="27" r="5.5" fill="#38bdf8" stroke="#1e3a8a" stroke-width="2"/>
      <circle cx="35.5" cy="25.5" r="1.8" fill="#ffffff"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M24 44 L17 56 H47 L40 44 Z" fill="#86efac" opacity=".32"/>
      <ellipse cx="32" cy="35" rx="24" ry="10.5" fill="url(#sk-ufo)" stroke="#14532d" stroke-width="2.2"/>
      <path d="M19 32 C19 20 24 14 32 14 C40 14 45 20 45 32 Z" fill="#a5f3fc" stroke="#0e7490" stroke-width="2"/>
      <path d="M24 21 Q27 17 32 17" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="17" cy="36" r="2.8" fill="#fde047"/><circle cx="32" cy="39" r="3" fill="#fde047"/>
      <circle cx="47" cy="36" r="2.8" fill="#fde047"/>
      <circle cx="28" cy="26" r="2" fill="#14532d"/><circle cx="36" cy="26" r="2" fill="#14532d"/>
    </svg>`,
  },
  angeldevil: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="14" rx="13" ry="4.5" stroke="#facc15" stroke-width="4" fill="none"/>
      <path d="M24 31 C11 21 5 26 8 36 C10 42 16 44 22 41" fill="#ffffff" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>
      <path d="M40 31 C53 21 59 26 56 36 C54 42 48 44 42 41" fill="#ffffff" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="32" cy="37" r="14.5" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.2"/>
      <path d="M25 35 Q27.5 32 30 35" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M34 35 Q36.5 32 39 35" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="23" cy="39" r="2.2" fill="#fda4af"/><circle cx="41" cy="39" r="2.2" fill="#fda4af"/>
      <path d="M28.5 42 Q32 45 35.5 42" stroke="#92400e" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M18 24 C12 16 14 9 19 8 C19 13 22 17 25 19 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
      <path d="M46 24 C52 16 50 9 45 8 C45 13 42 17 39 19 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="32" cy="37" r="18" fill="url(#sk-octo)" stroke="#4c1d95" stroke-width="2.2"/>
      <path d="M21 31 L28 34 M43 31 L36 34" stroke="#4c1d95" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="25" cy="36" r="2.6" fill="#fef08a"/><circle cx="39" cy="36" r="2.6" fill="#fef08a"/>
      <path d="M24 44 Q32 50 40 44" stroke="#4c1d95" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="27,45 29,49 31,45.8" fill="#ffffff"/><polygon points="37,45 35,49 33,45.8" fill="#ffffff"/>
    </svg>`,
  },
  knightmage: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M13 14 L32 8 L51 14 V31 C51 45 42 53 32 57 C22 53 13 45 13 31 Z" fill="url(#sk-sky)" stroke="#1e3a8a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M32 13 V51 M18 29 H46" stroke="#fde047" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="32" cy="29" r="5" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="48" rx="25" ry="7.5" fill="#7c3aed" stroke="#3b0764" stroke-width="2.2"/>
      <path d="M17 46 L29 10 C31 6 38 9 44 16 L39 20 L47 46 Z" fill="#6d28d9" stroke="#3b0764" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M19 41 Q32 45 45 41 L46 46 Q32 50 18 46 Z" fill="#facc15" stroke="#92400e" stroke-width="1.5"/>
      <path d="M31 23 L32.6 27.4 L37 29 L32.6 30.6 L31 35 L29.4 30.6 L25 29 L29.4 27.4 Z" fill="#fef08a"/>
      <circle cx="38" cy="21" r="2" fill="#fde047"/>
    </svg>`,
  },

  // ---- Food, Ocean & Arcade ----
  food: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M12 16 Q32 7 52 16 L32 56 Z" fill="url(#sk-gold)" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M10 17 Q32 7 54 17 L50 23 Q32 15 14 23 Z" fill="#d97706" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="27" cy="29" r="4.5" fill="#dc2626" stroke="#991b1b" stroke-width="1.3"/>
      <circle cx="38" cy="31" r="4" fill="#dc2626" stroke="#991b1b" stroke-width="1.3"/>
      <circle cx="31" cy="42" r="4.2" fill="#dc2626" stroke="#991b1b" stroke-width="1.3"/>
      <circle cx="24" cy="38" r="2.2" fill="#22c55e"/><circle cx="39" cy="23" r="2" fill="#22c55e"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="22" fill="#eab36c" stroke="#92400e" stroke-width="2.2"/>
      <path d="M32 10 C44 10 54 20 54 32 C54 38 49 40 46 37 C43 34 40 45 34 44 C28 43 26 49 20 45 C14 41 10 38 10 32 C10 20 20 10 32 10Z" fill="url(#sk-pink)" stroke="#be185d" stroke-width="1.8"/>
      <circle cx="32" cy="32" r="7.5" fill="#ffffff" stroke="#be185d" stroke-width="2"/>
      <line x1="21" y1="21" x2="25" y2="18" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
      <line x1="40" y1="18" x2="44" y2="22" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
      <line x1="45" y1="31" x2="48" y2="28" stroke="#a3e635" stroke-width="3" stroke-linecap="round"/>
      <line x1="17" y1="32" x2="20" y2="36" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  boba: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <rect x="30" y="6" width="7" height="16" rx="2" transform="rotate(10 33 14)" fill="#7c2d12"/>
      <path d="M17 20 H47 L43 54 C43 56 40 57 32 57 C24 57 21 56 21 54 Z" fill="url(#sk-boba)" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M14 20 C14 16 50 16 50 20 V23 H14 Z" fill="#fffbeb" stroke="#78350f" stroke-width="2"/>
      <circle cx="25" cy="49" r="3" fill="#291509"/><circle cx="32" cy="51" r="3" fill="#291509"/>
      <circle cx="39" cy="49" r="3" fill="#291509"/><circle cx="29" cy="44" r="2.6" fill="#291509"/>
      <circle cx="36" cy="44" r="2.6" fill="#291509"/>
      <circle cx="26" cy="34" r="2.1" fill="#451a03"/><circle cx="38" cy="34" r="2.1" fill="#451a03"/>
      <path d="M29.5 36.5 Q32 39 34.5 36.5" stroke="#451a03" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <rect x="29" y="6" width="6.5" height="15" rx="2" transform="rotate(-10 32 14)" fill="#f472b6"/>
      <path d="M17 22 H47 L43 54 C43 56 40 57 32 57 C24 57 21 56 21 54 Z" fill="url(#sk-matcha)" stroke="#15803d" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M16 22 Q24 12 32 16 Q40 12 48 22 Z" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/>
      <circle cx="32" cy="14" r="3.5" fill="#ef4444"/>
      <circle cx="26" cy="36" r="2.1" fill="#14532d"/><circle cx="38" cy="36" r="2.1" fill="#14532d"/>
      <circle cx="22.5" cy="39" r="2" fill="#fda4af"/><circle cx="41.5" cy="39" r="2" fill="#fda4af"/>
      <path d="M29.5 39 Q32 41.5 34.5 39" stroke="#14532d" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
  },
  ocean: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M14 45 Q10 53 16 55 Q21 56 22 48 M24 47 Q24 56 30 56 M40 47 Q40 56 34 56 M50 45 Q54 53 48 55 Q43 56 42 48" stroke="#7e22ce" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      <ellipse cx="32" cy="30" rx="20" ry="18" fill="url(#sk-octo)" stroke="#581c87" stroke-width="2.2"/>
      <path d="M20 20 Q24 15 31 15" stroke="#f5d0fe" stroke-width="3" stroke-linecap="round" opacity=".75"/>
      <circle cx="24" cy="31" r="2.8" fill="#1e1b4b"/><circle cx="40" cy="31" r="2.8" fill="#1e1b4b"/>
      <circle cx="23.2" cy="30" r="1" fill="#fff"/><circle cx="39.2" cy="30" r="1" fill="#fff"/>
      <ellipse cx="19" cy="35" rx="3" ry="1.8" fill="#fda4af"/><ellipse cx="45" cy="35" rx="3" ry="1.8" fill="#fda4af"/>
      <path d="M28.5 36.5 Q32 40 35.5 36.5" stroke="#3b0764" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M32 7 L38.8 23.2 L56.5 24.5 L43 36 L47.2 53.5 L32 44 L16.8 53.5 L21 36 L7.5 24.5 L25.2 23.2 Z" fill="url(#sk-pumpkin)" stroke="#9a3412" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="32" cy="17" r="1.8" fill="#fef08a"/><circle cx="46" cy="27" r="1.8" fill="#fef08a"/>
      <circle cx="18" cy="27" r="1.8" fill="#fef08a"/><circle cx="41" cy="44" r="1.8" fill="#fef08a"/>
      <circle cx="23" cy="44" r="1.8" fill="#fef08a"/>
      <circle cx="27.5" cy="31" r="2.3" fill="#431407"/><circle cx="36.5" cy="31" r="2.3" fill="#431407"/>
      <path d="M29 36.5 Q32 39.5 35 36.5" stroke="#431407" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  },
  sakura: {
    x: `<svg viewBox="0 0 64 64" fill="none">
      <g transform="translate(32,32)" fill="url(#sk-pink)" stroke="#be185d" stroke-width="1.9" stroke-linejoin="round">
        <path d="M0 -4 C-10 -10 -13 -22 -4 -26 C-1 -27 0 -22 0 -22 C0 -22 1 -27 4 -26 C13 -22 10 -10 0 -4Z"/>
        <path d="M0 -4 C-10 -10 -13 -22 -4 -26 C-1 -27 0 -22 0 -22 C0 -22 1 -27 4 -26 C13 -22 10 -10 0 -4Z" transform="rotate(72)"/>
        <path d="M0 -4 C-10 -10 -13 -22 -4 -26 C-1 -27 0 -22 0 -22 C0 -22 1 -27 4 -26 C13 -22 10 -10 0 -4Z" transform="rotate(144)"/>
        <path d="M0 -4 C-10 -10 -13 -22 -4 -26 C-1 -27 0 -22 0 -22 C0 -22 1 -27 4 -26 C13 -22 10 -10 0 -4Z" transform="rotate(216)"/>
        <path d="M0 -4 C-10 -10 -13 -22 -4 -26 C-1 -27 0 -22 0 -22 C0 -22 1 -27 4 -26 C13 -22 10 -10 0 -4Z" transform="rotate(288)"/>
      </g>
      <circle cx="32" cy="32" r="5.5" fill="#fde047" stroke="#db2777" stroke-width="1.6"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none">
      <path d="M32 7 L38 22 L54 20 L43 32 L50 46 L35 42 L32 52 L29 42 L14 46 L21 32 L10 20 L26 22 Z" fill="url(#sk-flm)" stroke="#7c2d12" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M32 18 V57 M32 32 L44 27 M32 32 L20 27" stroke="#fef3c7" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
  },
  pixel: {
    x: `<svg viewBox="0 0 64 64" fill="none" shape-rendering="crispEdges">
      <path d="M16 14 H28 V20 H36 V14 H48 V20 H54 V34 H48 V40 H42 V46 H36 V52 H28 V46 H22 V40 H16 V34 H10 V20 H16 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/>
      <rect x="16" y="20" width="6" height="6" fill="#fecaca"/>
      <rect x="16" y="26" width="6" height="4" fill="#fca5a5"/>
      <rect x="42" y="26" width="6" height="8" fill="#b91c1c"/>
      <rect x="36" y="34" width="6" height="6" fill="#b91c1c"/>
    </svg>`,
    o: `<svg viewBox="0 0 64 64" fill="none" shape-rendering="crispEdges">
      <path d="M22 12 H42 V18 H48 V24 H54 V34 H48 V40 H42 V46 H36 V52 H28 V46 H22 V40 H16 V34 H10 V24 H16 V18 H22 Z" fill="#22d3ee" stroke="#0e7490" stroke-width="3"/>
      <rect x="22" y="18" width="10" height="6" fill="#ecfeff"/>
      <rect x="16" y="24" width="6" height="8" fill="#a5f3fc"/>
      <rect x="36" y="28" width="10" height="6" fill="#0891b2"/>
      <rect x="30" y="34" width="10" height="8" fill="#0891b2"/>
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
