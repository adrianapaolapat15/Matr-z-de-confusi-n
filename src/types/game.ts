export type AppStep = 'welcome' | 'learn' | 'scenarios' | 'play' | 'final' | 'results';

export type ScenarioId = 'banca' | 'marketing' | 'salud' | 'ecommerce';

export type LevelId = 'nivel1' | 'nivel2' | 'nivel3' | 'final';

export type ClassPolarity = 'positive' | 'negative';

export type MatrixQuadrant = 'TP' | 'FP' | 'TN' | 'FN';

export interface MatrixCounts {
  TP: number;
  FP: number;
  TN: number;
  FN: number;
}

export interface CaseItem {
  id: string;
  scenarioId: ScenarioId;
  code: string;
  title: string;
  description: string;
  signals: string[];
  realClass: ClassPolarity;
  realLabel: string;
  hint?: string;
  explanationCorrect: string;
  explanationWrong: string;
}

export interface ScenarioDefinition {
  id: ScenarioId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  positiveLabel: string;
  negativeLabel: string;
  positiveActionLabel: string;
  negativeActionLabel: string;
  fpBusinessImpact: string;
  fnBusinessImpact: string;
  metricExamples: {
    accuracy: string;
    precision: string;
    recall: string;
    f1: string;
  };
}

export interface LevelDefinition {
  id: LevelId;
  numberLabel: string;
  title: string;
  subtitle: string;
  description: string;
  xpPerCorrect: number;
  showRealClassDirectly: boolean;
  allowHintButton: boolean;
  immediateFeedback: boolean;
  caseCount: number;
}

export interface ClassificationRecord {
  caseItem: CaseItem;
  userPrediction: ClassPolarity;
  quadrant: MatrixQuadrant;
  isCorrect: boolean;
  xpEarned: number;
  usedHint: boolean;
}

export interface MetricValue {
  value: number | null;
  formatted: string;
  isDefined: boolean;
  undefinedReason?: string;
  numerator: number;
  denominator: number;
}

export interface MetricsSummary {
  total: number;
  correctTotal: number;
  errorTotal: number;
  accuracy: MetricValue;
  precision: MetricValue;
  recall: MetricValue;
  f1Score: MetricValue;
  oer: MetricValue;
  interpretationTitle: string;
  interpretationBody: string;
}

export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  iconKey: 'award' | 'target' | 'search' | 'flame' | 'briefcase' | 'brain';
}

export interface SessionRunResult {
  scenarioId: ScenarioId | 'mixto';
  levelId: LevelId;
  counts: MatrixCounts;
  records: ClassificationRecord[];
  xpEarned: number;
  bestStreakInRun: number;
  completedAt: string;
  newlyUnlockedBadges: string[];
}

export interface PlayerProgress {
  totalXp: number;
  currentStreak: number;
  bestStreak: number;
  challengesCompleted: number;
  completedKeys: string[];
  scenariosPlayed: ScenarioId[];
  cumulativeCounts: MatrixCounts;
  unlockedBadges: string[];
  lastRun: SessionRunResult | null;
}
