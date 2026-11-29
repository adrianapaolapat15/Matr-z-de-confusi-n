import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  Flame,
  GripVertical,
  HelpCircle,
  Lock,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { BADGES, FINAL_LEVEL_DEF, LEVELS, SCENARIOS } from '../data/scenarios';
import {
  CaseItem,
  ClassPolarity,
  ClassificationRecord,
  LevelId,
  MatrixCounts,
  MatrixQuadrant,
  ScenarioId,
  SessionRunResult,
} from '../types/game';
import {
  calculateMetrics,
  determineQuadrant,
  isCorrectQuadrant,
} from '../utils/metrics';
import { ConfusionMatrixWidget } from './ConfusionMatrixWidget';

interface GameArenaProps {
  scenarioId: ScenarioId;
  levelId: LevelId;
  cases: CaseItem[];
  currentGlobalStreak: number;
  onRecordStep: (
    quadrant: MatrixQuadrant,
    isCorrect: boolean,
    xpEarned: number
  ) => void;
  onCompleteRun: (result: SessionRunResult) => string[];
  onViewResults: () => void;
  onChangeScenario: () => void;
  onRestartRun: () => void;
}

export function GameArena({
  scenarioId,
  levelId,
  cases,
  currentGlobalStreak,
  onRecordStep,
  onCompleteRun,
  onViewResults,
  onChangeScenario,
  onRestartRun,
}: GameArenaProps) {
  const isFinal = levelId === 'final';
  const levelDef = isFinal ? FINAL_LEVEL_DEF : LEVELS[levelId];
  const scenarioDef = SCENARIOS[scenarioId];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [counts, setCounts] = useState<MatrixCounts>({ TP: 0, FP: 0, TN: 0, FN: 0 });
  const [records, setRecords] = useState<ClassificationRecord[]>([]);
  const [lastRecord, setLastRecord] = useState<ClassificationRecord | null>(null);
  const [highlightedQuadrant, setHighlightedQuadrant] = useState<MatrixQuadrant | null>(null);
  const [hintRevealed, setHintRevealed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOverZone, setDragOverZone] = useState<ClassPolarity | null>(null);
  const [runXp, setRunXp] = useState(0);
  const [runStreak, setRunStreak] = useState(0);
  const [bestRunStreak, setBestRunStreak] = useState(0);
  const [completedResult, setCompletedResult] = useState<SessionRunResult | null>(null);

  // Reiniciar estado si cambia el escenario, nivel o lista de casos
  useEffect(() => {
    setCurrentIndex(0);
    setCounts({ TP: 0, FP: 0, TN: 0, FN: 0 });
    setRecords([]);
    setLastRecord(null);
    setHighlightedQuadrant(null);
    setHintRevealed(false);
    setIsDragging(false);
    setDragOverZone(null);
    setRunXp(0);
    setRunStreak(0);
    setBestRunStreak(0);
    setCompletedResult(null);
  }, [scenarioId, levelId, cases]);

  const currentCase = cases[currentIndex];
  const activeScenarioForCase = currentCase
    ? SCENARIOS[currentCase.scenarioId]
    : scenarioDef;

  const progressPct = Math.round((records.length / cases.length) * 100);
  const liveMetrics = calculateMetrics(counts);

  const handleClassify = (predicted: ClassPolarity) => {
    if (!currentCase || lastRecord !== null || completedResult !== null) return;

    const quadrant = determineQuadrant(currentCase.realClass, predicted);
    const isCorrect = isCorrectQuadrant(quadrant);

    const nextStreak = isCorrect ? runStreak + 1 : 0;
    const nextBestStreak = Math.max(bestRunStreak, nextStreak);
    const streakBonus = isCorrect && nextStreak >= 2 ? 10 : 0;
    const hintPenalty = hintRevealed ? 5 : 0;
    const xpEarned = isCorrect
      ? Math.max(10, levelDef.xpPerCorrect + streakBonus - hintPenalty)
      : 0;

    const record: ClassificationRecord = {
      caseItem: currentCase,
      userPrediction: predicted,
      quadrant,
      isCorrect,
      xpEarned,
      usedHint: hintRevealed,
    };

    const nextCounts: MatrixCounts = {
      ...counts,
      [quadrant]: counts[quadrant] + 1,
    };
    const nextRecords = [...records, record];
    const nextRunXp = runXp + xpEarned;

    setCounts(nextCounts);
    setRecords(nextRecords);
    setRunXp(nextRunXp);
    setRunStreak(nextStreak);
    setBestRunStreak(nextBestStreak);
    setDragOverZone(null);
    setIsDragging(false);

    onRecordStep(quadrant, isCorrect, xpEarned);

    if (levelDef.immediateFeedback) {
      setLastRecord(record);
      setHighlightedQuadrant(quadrant);
    } else {
      // En Desafío Final avanzamos directamente sin mostrar pistas inmediatas
      if (currentIndex + 1 < cases.length) {
        setCurrentIndex((prev) => prev + 1);
        setHintRevealed(false);
      } else {
        finishRun(nextCounts, nextRecords, nextRunXp, nextBestStreak);
      }
    }
  };

  const finishRun = (
    finalCounts: MatrixCounts,
    finalRecords: ClassificationRecord[],
    finalXp: number,
    finalBestStreak: number
  ) => {
    const partialResult: SessionRunResult = {
      scenarioId: isFinal ? 'mixto' : scenarioId,
      levelId,
      counts: finalCounts,
      records: finalRecords,
      xpEarned: finalXp,
      bestStreakInRun: finalBestStreak,
      completedAt: new Date().toISOString(),
      newlyUnlockedBadges: [],
    };
    const unlocked = onCompleteRun(partialResult);
    setCompletedResult({
      ...partialResult,
      newlyUnlockedBadges: unlocked,
    });
  };

  const handleNextCase = () => {
    if (currentIndex + 1 < cases.length) {
      setCurrentIndex((prev) => prev + 1);
      setLastRecord(null);
      setHighlightedQuadrant(null);
      setHintRevealed(false);
    } else {
      finishRun(counts, records, runXp, bestRunStreak);
    }
  };

  // Pantalla de celebración al completar el nivel
  if (completedResult) {
    const summary = calculateMetrics(completedResult.counts);
    const unlockedBadgeObjects = BADGES.filter((b) =>
      completedResult.newlyUnlockedBadges.includes(b.id)
    );

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="relative overflow-hidden bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 text-center space-y-6">
          {/* Partículas sutiles de celebración */}
          <div
            aria-hidden="true"
            className="pointer-events-none flex justify-center gap-6 text-indigo-500/80"
          >
            <Sparkles className="w-6 h-6 animate-confetti-rise" />
            <Award className="w-7 h-7 text-emerald-500 animate-confetti-rise" />
            <Sparkles className="w-6 h-6 text-amber-500 animate-confetti-rise" />
          </div>

          <div>
            <p className="text-sm font-semibold text-emerald-700">
              ¡Reto completado con éxito!
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
              {isFinal
                ? 'Has completado el Desafío Final'
                : `${levelDef.numberLabel}: ${levelDef.title} superado`}
            </h1>
            <p className="text-slate-600 mt-2">
              {isFinal
                ? 'Clasificaste los 10 casos sin pistas. Ya puedes inspeccionar tu matriz final y tus métricas.'
                : `Completaste todos los casos de ${scenarioDef.name}.`}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">Puntos obtenidos</div>
              <div className="font-mono-nums text-2xl font-bold text-indigo-700 mt-1">
                +{completedResult.xpEarned} XP
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">Exactitud (Accuracy)</div>
              <div className="font-mono-nums text-2xl font-bold text-slate-900 mt-1">
                {summary.accuracy.formatted}
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">Aciertos</div>
              <div className="font-mono-nums text-2xl font-bold text-emerald-700 mt-1">
                {summary.correctTotal} / {summary.total}
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">Mejor racha</div>
              <div className="font-mono-nums text-2xl font-bold text-amber-700 mt-1">
                {completedResult.bestStreakInRun}
              </div>
            </div>
          </div>

          {unlockedBadgeObjects.length > 0 && (
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5 text-left">
              <div className="text-xs font-semibold text-indigo-700 mb-2">
                Nuevas insignias desbloqueadas
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {unlockedBadgeObjects.map((badge) => (
                  <div
                    key={badge.id}
                    className="bg-white border border-indigo-100 rounded-lg p-3 flex items-center gap-3"
                  >
                    <Award className="w-5 h-5 text-indigo-600 shrink-0" aria-hidden="true" />
                    <div>
                      <div className="text-sm font-bold text-slate-900">{badge.name}</div>
                      <div className="text-xs text-slate-600">{badge.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onViewResults}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors"
            >
              <span>Ver panel completo de métricas y análisis</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onRestartRun}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Volver a jugar</span>
            </button>

            <button
              type="button"
              onClick={onChangeScenario}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors"
            >
              <span>Cambiar escenario</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const quadrantFeedbackStyle: Record<
    MatrixQuadrant,
    { bg: string; border: string; titleColor: string; Icon: typeof CheckCircle2; label: string }
  > = {
    TP: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-300',
      titleColor: 'text-emerald-900',
      Icon: CheckCircle2,
      label: 'TP · Verdadero Positivo',
    },
    TN: {
      bg: 'bg-sky-50',
      border: 'border-sky-300',
      titleColor: 'text-sky-900',
      Icon: ShieldCheck,
      label: 'TN · Verdadero Negativo',
    },
    FP: {
      bg: 'bg-amber-50',
      border: 'border-amber-300',
      titleColor: 'text-amber-900',
      Icon: AlertTriangle,
      label: 'FP · Falso Positivo',
    },
    FN: {
      bg: 'bg-rose-50',
      border: 'border-rose-300',
      titleColor: 'text-rose-900',
      Icon: XCircle,
      label: 'FN · Falso Negativo',
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Cabecera de progreso del reto */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-indigo-600">
              {isFinal
                ? `Desafío Final · Escenario: ${activeScenarioForCase.shortName}`
                : `${scenarioDef.name} · ${levelDef.numberLabel}: ${levelDef.title}`}
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
              Clasifica y gana: decide la predicción del modelo
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5 text-slate-700">
              <span>Tarjetas:</span>
              <span className="font-mono-nums font-bold text-slate-900">
                {records.length} / {cases.length}
              </span>
            </div>

            {!isFinal && (
              <>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <Flame className="w-4 h-4 text-amber-600" aria-hidden="true" />
                  <span>Racha:</span>
                  <span className="font-mono-nums font-bold text-slate-900">
                    {runStreak} (Global: {currentGlobalStreak})
                  </span>
                </div>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <div className="font-mono-nums font-bold text-indigo-700">
                  +{runXp} XP
                </div>
              </>
            )}

            <button
              type="button"
              onClick={onRestartRun}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reiniciar</span>
            </button>
          </div>
        </div>

        {/* Barra de progreso */}
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Layout de dos zonas: Escenario interactivo (7 cols) + Matriz en vivo (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ZONA IZQUIERDA: Tarjeta de caso + Zonas Drag & Drop */}
        <div className="lg:col-span-7 space-y-5">
          {currentCase && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono-nums text-xs font-semibold text-slate-500">
                  Caso {currentIndex + 1} de {cases.length} · {currentCase.code}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {activeScenarioForCase.shortName}
                </span>
              </div>

              {/* Tarjeta central arrastrable */}
              <div
                draggable={lastRecord === null}
                onDragStart={(e) => {
                  if (lastRecord !== null) return;
                  e.dataTransfer.setData('text/plain', currentCase.id);
                  e.dataTransfer.effectAllowed = 'move';
                  setIsDragging(true);
                }}
                onDragEnd={() => {
                  setIsDragging(false);
                  setDragOverZone(null);
                }}
                className={`rounded-xl border-2 p-5 transition-all select-none ${
                  lastRecord === null
                    ? 'cursor-grab active:cursor-grabbing border-indigo-200 bg-slate-50/70 hover:border-indigo-400'
                    : 'border-slate-200 bg-slate-50 opacity-85'
                } ${isDragging ? 'scale-[0.98] opacity-60 ring-2 ring-indigo-500' : ''}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                      {currentCase.title}
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                      {currentCase.description}
                    </p>
                  </div>
                  {lastRecord === null && (
                    <span
                      className="p-2 text-slate-400 shrink-0 hidden sm:inline-flex"
                      title="Arrastra esta tarjeta"
                    >
                      <GripVertical className="w-5 h-5" aria-hidden="true" />
                    </span>
                  )}
                </div>

                {/* Señales del caso */}
                <div className="mt-4 pt-4 border-t border-slate-200/80">
                  <div className="text-xs font-semibold text-slate-500 mb-2">
                    Señales observadas en este caso:
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-700">
                    {currentCase.signals.map((sig, i) => (
                      <span key={sig} className="inline-flex items-center gap-1.5">
                        {i > 0 && (
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                        )}
                        <span className="font-medium">{sig}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Información de la Clase Real */}
                <div className="mt-4 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                  {levelDef.showRealClassDirectly ? (
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-semibold text-slate-600">Clase real:</span>
                      <span
                        className={`font-bold ${
                          currentCase.realClass === 'positive'
                            ? 'text-emerald-700'
                            : 'text-sky-700'
                        }`}
                      >
                        {currentCase.realClass === 'positive' ? 'Positivo' : 'Negativo'} (
                        {currentCase.realLabel})
                      </span>
                    </div>
                  ) : levelDef.allowHintButton ? (
                    <div className="w-full flex flex-wrap items-center justify-between gap-3">
                      {hintRevealed ? (
                        <div className="text-sm text-slate-700">
                          <span className="font-semibold text-indigo-700">
                            Pista / Clase real:{' '}
                          </span>
                          <span className="font-bold">
                            {currentCase.realClass === 'positive' ? 'Positivo' : 'Negativo'} (
                            {currentCase.realLabel})
                          </span>
                          {currentCase.hint && (
                            <span className="text-slate-600"> — {currentCase.hint}</span>
                          )}
                        </div>
                      ) : (
                        <>
                          <span className="text-xs sm:text-sm text-slate-500">
                            Clase real reservada en datos · Analiza las señales
                          </span>
                          {lastRecord === null && (
                            <button
                              type="button"
                              onClick={() => setHintRevealed(true)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors whitespace-nowrap"
                            >
                              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Ver clase real (-5 XP)</span>
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        Clase real registrada internamente · Clasifica sin pistas
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Instrucción clara */}
              {lastRecord === null && (
                <p className="text-xs sm:text-sm font-medium text-slate-600 text-center">
                  Arrastra la tarjeta hacia una de las dos zonas o haz clic en el botón
                  correspondiente para registrar la predicción del modelo.
                </p>
              )}

              {/* Dos zonas de clasificación: PREDICCIÓN POSITIVA y PREDICCIÓN NEGATIVA */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  disabled={lastRecord !== null}
                  onClick={() => handleClassify('positive')}
                  onDragOver={(e) => {
                    if (lastRecord !== null) return;
                    e.preventDefault();
                    setDragOverZone('positive');
                  }}
                  onDragLeave={() => setDragOverZone(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOverZone(null);
                    handleClassify('positive');
                  }}
                  className={`rounded-xl border-2 border-dashed p-5 text-left transition-all min-h-[112px] flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    lastRecord !== null
                      ? 'opacity-55 cursor-not-allowed border-slate-200 bg-slate-50'
                      : dragOverZone === 'positive'
                      ? 'border-emerald-600 bg-emerald-50 scale-[1.01]'
                      : 'border-emerald-300 bg-emerald-50/40 hover:bg-emerald-50 hover:border-emerald-500 cursor-pointer'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wide text-emerald-800">
                      PREDICCIÓN POSITIVA
                    </span>
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-700 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-2">
                    <div className="font-display text-lg font-bold text-slate-900">
                      {activeScenarioForCase.positiveActionLabel}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      Soltar aquí o hacer clic para predecir Positivo
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  disabled={lastRecord !== null}
                  onClick={() => handleClassify('negative')}
                  onDragOver={(e) => {
                    if (lastRecord !== null) return;
                    e.preventDefault();
                    setDragOverZone('negative');
                  }}
                  onDragLeave={() => setDragOverZone(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOverZone(null);
                    handleClassify('negative');
                  }}
                  className={`rounded-xl border-2 border-dashed p-5 text-left transition-all min-h-[112px] flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    lastRecord !== null
                      ? 'opacity-55 cursor-not-allowed border-slate-200 bg-slate-50'
                      : dragOverZone === 'negative'
                      ? 'border-sky-600 bg-sky-50 scale-[1.01]'
                      : 'border-sky-300 bg-sky-50/40 hover:bg-sky-50 hover:border-sky-500 cursor-pointer'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wide text-sky-800">
                      PREDICCIÓN NEGATIVA
                    </span>
                    <ShieldCheck
                      className="w-5 h-5 text-sky-700 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-2">
                    <div className="font-display text-lg font-bold text-slate-900">
                      {activeScenarioForCase.negativeActionLabel}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      Soltar aquí o hacer clic para predecir Negativo
                    </div>
                  </div>
                </button>
              </div>

              {/* Retroalimentación inmediata (Niveles 1, 2, 3) */}
              {lastRecord && (() => {
                const fStyle = quadrantFeedbackStyle[lastRecord.quadrant];
                const FIcon = fStyle.Icon;

                return (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl border p-5 space-y-3 ${fStyle.bg} ${fStyle.border}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <FIcon className={`w-5 h-5 shrink-0 ${fStyle.titleColor}`} aria-hidden="true" />
                        <span className={`font-display text-base sm:text-lg font-bold ${fStyle.titleColor}`}>
                          {lastRecord.isCorrect ? 'Predicción correcta' : 'Predicción incorrecta'} ·{' '}
                          {fStyle.label}
                        </span>
                      </div>
                      <span className="font-mono-nums text-sm font-bold text-slate-900">
                        {lastRecord.isCorrect ? `+${lastRecord.xpEarned} XP` : '+0 XP'}
                      </span>
                    </div>

                    <div className="text-xs sm:text-sm text-slate-700 flex flex-wrap gap-x-4 gap-y-1">
                      <span>
                        <strong>Realidad:</strong> {lastRecord.caseItem.realLabel} (
                        {lastRecord.caseItem.realClass === 'positive'
                          ? 'Positivo'
                          : 'Negativo'}
                        )
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        <strong>Tu predicción:</strong>{' '}
                        {lastRecord.userPrediction === 'positive'
                          ? 'Positivo'
                          : 'Negativo'}
                      </span>
                    </div>

                    <p className="text-sm text-slate-800 leading-relaxed">
                      {lastRecord.isCorrect
                        ? lastRecord.caseItem.explanationCorrect
                        : lastRecord.caseItem.explanationWrong}
                    </p>

                    <div className="pt-1 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextCase}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors"
                      >
                        <span>
                          {currentIndex + 1 < cases.length
                            ? 'Siguiente caso'
                            : 'Finalizar reto y ver resultados'}
                        </span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>

        {/* ZONA DERECHA: Matriz de confusión en tiempo real (o progreso oculto en Desafío Final) */}
        <div className="lg:col-span-5 space-y-4">
          {!isFinal ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Matriz de confusión en vivo
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Se actualiza automáticamente con cada clasificación.
                  </p>
                </div>
                <span className="font-mono-nums text-xs font-semibold text-indigo-700">
                  N = {liveMetrics.total}
                </span>
              </div>

              <ConfusionMatrixWidget
                counts={counts}
                positiveLabel={scenarioDef.positiveLabel}
                negativeLabel={scenarioDef.negativeLabel}
                highlightedQuadrant={highlightedQuadrant}
                compact
              />

              {/* Métricas en vivo resumidas */}
              <div className="pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                  <div className="text-[11px] text-slate-500">Accuracy</div>
                  <div className="font-mono-nums text-sm font-bold text-slate-900 mt-0.5">
                    {liveMetrics.accuracy.formatted}
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                  <div className="text-[11px] text-slate-500">Precision</div>
                  <div className="font-mono-nums text-sm font-bold text-slate-900 mt-0.5">
                    {liveMetrics.precision.formatted}
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                  <div className="text-[11px] text-slate-500">Recall</div>
                  <div className="font-mono-nums text-sm font-bold text-slate-900 mt-0.5">
                    {liveMetrics.recall.formatted}
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                  <div className="text-[11px] text-slate-500">F1-Score</div>
                  <div className="font-mono-nums text-sm font-bold text-slate-900 mt-0.5">
                    {liveMetrics.f1Score.formatted}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="p-2.5 rounded-xl bg-slate-100 text-slate-700">
                  <Eye className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Modo Desafío Final
                  </h2>
                  <p className="text-xs text-slate-500">
                    Sin pistas ni matriz visible hasta terminar los {cases.length} casos.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-600">
                  Registro de decisiones enviadas
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {cases.map((c, idx) => {
                    const rec = records[idx];
                    return (
                      <div
                        key={c.id}
                        className={`rounded-lg border py-2.5 text-center font-mono-nums text-xs font-semibold ${
                          rec
                            ? 'bg-indigo-50 border-indigo-200 text-indigo-800'
                            : idx === currentIndex
                            ? 'bg-white border-indigo-600 text-indigo-700 ring-2 ring-indigo-600/20'
                            : 'bg-slate-50 border-slate-200 text-slate-400'
                        }`}
                      >
                        #{idx + 1}
                        <div className="text-[10px] font-sans mt-0.5">
                          {rec
                            ? rec.userPrediction === 'positive'
                              ? 'Pred +'
                              : 'Pred -'
                            : idx === currentIndex
                            ? 'Actual'
                            : 'Pend.'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Al completar la décima tarjeta revelaremos tu matriz de confusión
                consolidada, el puntaje total, tus insignias desbloqueadas y un análisis
                personalizado según tus aciertos y errores.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
