import { ArrowRight, BookOpen, Check, Play, Trophy } from 'lucide-react';
import { BADGES } from '../data/scenarios';
import { PlayerProgress } from '../types/game';
import { getPlayerRank } from '../utils/storage';
import { ConfusionMatrixWidget } from './ConfusionMatrixWidget';

interface WelcomeScreenProps {
  progress: PlayerProgress;
  onStartChallenge: () => void;
  onGoLearn: () => void;
  onOpenBadges: () => void;
}

const LEARNING_POINTS = [
  'Qué es una matriz de confusión y cómo se organiza en filas y columnas.',
  'Qué significa clasificar correctamente o equivocadamente un caso.',
  'Diferencia entre verdaderos positivos (TP), falsos positivos (FP), verdaderos negativos (TN) y falsos negativos (FN).',
  'Cómo interpretar los resultados de un modelo de clasificación en negocios reales.',
  'Cómo calcular e interpretar Accuracy, Precision, Recall y F1-Score.',
];

export function WelcomeScreen({
  progress,
  onStartChallenge,
  onGoLearn,
  onOpenBadges,
}: WelcomeScreenProps) {
  const rank = getPlayerRank(progress.totalXp);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Hero 2-column split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-2xl p-6 sm:p-10">
          <div>
            <p className="text-sm font-semibold text-indigo-600 mb-2">
              Aprende Machine Learning jugando
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] max-w-2xl">
              CONFUSION MATRIX CHALLENGE
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Domina la evaluación de modelos de clasificación sin fórmulas abstractas.
              Clasifica casos reales arrastrando tarjetas, observa cómo reacciona la
              matriz en tiempo real y descubre el impacto de cada decisión.
            </p>

            {/* ¿Qué aprenderás? */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
                ¿Qué aprenderás?
              </h2>
              <ul className="space-y-3">
                {LEARNING_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartChallenge}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-600"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>¡COMENZAR EL RETO!</span>
            </button>

            <button
              type="button"
              onClick={onGoLearn}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Conocer los 4 resultados</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Columna derecha: vista previa estructurada de la matriz */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 mb-2">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Mapa de la Matriz 2×2
              </h2>
              <span className="text-xs font-medium text-slate-500">
                Filas: Real · Columnas: Predicción
              </span>
            </div>
            <p className="text-sm text-slate-600 mb-5">
              Cada decisión que tomes clasificando un caso caerá exactamente en uno de
              estos cuatro cuadrantes.
            </p>

            <ConfusionMatrixWidget
              counts={{ TP: 0, FP: 0, TN: 0, FN: 0 }}
              showExampleLabelsOnly
              compact
            />
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 text-xs sm:text-sm text-slate-600 flex items-center justify-between gap-4">
            <span>4 escenarios reales de negocio</span>
            <span aria-hidden="true">·</span>
            <span>3 niveles + Desafío Final</span>
          </div>
        </div>
      </div>

      {/* KPI Strip del jugador (full-width row below hero split) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">Nivel del jugador</div>
          <div className="mt-1.5 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-indigo-600 shrink-0" aria-hidden="true" />
            <span className="font-display text-lg sm:text-xl font-bold text-slate-900">
              Nivel {rank.levelNumber} · {rank.title}
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">Puntos XP acumulados</div>
          <div className="mt-1.5 font-mono-nums text-2xl sm:text-3xl font-bold text-slate-900">
            {progress.totalXp} XP
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">Retos completados</div>
          <div className="mt-1.5 font-mono-nums text-2xl sm:text-3xl font-bold text-slate-900">
            {progress.challengesCompleted}
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenBadges}
          className="text-left bg-white border border-slate-200 hover:border-indigo-300 rounded-xl p-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
        >
          <div className="text-xs font-medium text-slate-500">Insignias desbloqueadas</div>
          <div className="mt-1.5 font-mono-nums text-2xl sm:text-3xl font-bold text-indigo-700">
            {progress.unlockedBadges.length} / {BADGES.length}
          </div>
        </button>
      </div>
    </div>
  );
}
