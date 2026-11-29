import { PlayerProgress } from '../types/game';

const STORAGE_KEY = 'confusion_matrix_challenge_progress_v1';

export const DEFAULT_PROGRESS: PlayerProgress = {
  totalXp: 0,
  currentStreak: 0,
  bestStreak: 0,
  challengesCompleted: 0,
  completedKeys: [],
  scenariosPlayed: [],
  cumulativeCounts: {
    TP: 0,
    FP: 0,
    TN: 0,
    FN: 0,
  },
  unlockedBadges: [],
  lastRun: null,
};

export function loadPlayerProgress(): PlayerProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      cumulativeCounts: {
        ...DEFAULT_PROGRESS.cumulativeCounts,
        ...(parsed.cumulativeCounts ?? {}),
      },
      completedKeys: Array.isArray(parsed.completedKeys) ? parsed.completedKeys : [],
      scenariosPlayed: Array.isArray(parsed.scenariosPlayed) ? parsed.scenariosPlayed : [],
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function savePlayerProgress(progress: PlayerProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearPlayerProgress(): PlayerProgress {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors cleanly
  }
  return DEFAULT_PROGRESS;
}

export interface PlayerRank {
  levelNumber: number;
  title: string;
  minXp: number;
  nextXp: number | null;
}

const RANKS: PlayerRank[] = [
  { levelNumber: 1, title: 'Aprendiz de Datos', minXp: 0, nextXp: 150 },
  { levelNumber: 2, title: 'Explorador ML', minXp: 150, nextXp: 400 },
  { levelNumber: 3, title: 'Analista de Modelos', minXp: 400, nextXp: 800 },
  { levelNumber: 4, title: 'Especialista en Métricas', minXp: 800, nextXp: 1400 },
  { levelNumber: 5, title: 'Maestro de la Matriz', minXp: 1400, nextXp: null },
];

export function getPlayerRank(xp: number): PlayerRank {
  let current = RANKS[0];
  for (const rank of RANKS) {
    if (xp >= rank.minXp) {
      current = rank;
    }
  }
  return current;
}
