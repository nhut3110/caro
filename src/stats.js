// Lightweight persistent player stats, streaks, AI badges & puzzle progress.
const KEY = "caro_stats_v1";

const empty = () => ({
  played: 0,
  wins: 0,
  losses: 0,
  draws: 0,
  streak: 0,
  bestStreak: 0,
  onlineWins: 0,
  botCleared: { easy: 0, medium: 0, hard: 0, extreme: 0 },
  puzzles: [],
});

export function loadStats() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw);
    return {
      ...empty(),
      ...parsed,
      botCleared: { ...empty().botCleared, ...(parsed.botCleared || {}) },
      puzzles: Array.isArray(parsed.puzzles) ? parsed.puzzles : [],
    };
  } catch {
    return empty();
  }
}

function saveStats(s) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
}

export function recordMatch({ mode, level, outcome }) {
  // outcome: "win" | "lose" | "draw" (only tracked for bot & online)
  if (mode !== "bot" && mode !== "online") return loadStats();
  const s = loadStats();
  s.played++;
  if (outcome === "win") {
    s.wins++;
    s.streak++;
    if (s.streak > s.bestStreak) s.bestStreak = s.streak;
    if (mode === "online") s.onlineWins++;
    if (mode === "bot" && level && level in s.botCleared) {
      s.botCleared[level]++;
    }
  } else if (outcome === "lose") {
    s.losses++;
    s.streak = 0;
  } else {
    s.draws++;
  }
  saveStats(s);
  return s;
}

export function markPuzzleSolved(id) {
  const s = loadStats();
  if (!s.puzzles.includes(id)) {
    s.puzzles.push(id);
    s.puzzles.sort((a, b) => a - b);
    saveStats(s);
  }
  return s;
}

export function resetStats() {
  const s = empty();
  saveStats(s);
  return s;
}
