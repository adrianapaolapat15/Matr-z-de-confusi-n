import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Play,
  RotateCcw,
  ShieldCheck,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { BADGES, FINAL_LEVEL_DEF, LEVELS, SCENARIOS } from '../data/scenarios';
import { MatrixQuadrant, PlayerProgress } from '../types/game';
import { calculateMetrics, generatePersonalizedFeedback } from '../utils/metrics';
import { getPlayerRank } from '../utils/storage';
import { ConfusionMatrixWidget } from './ConfusionMatrixWidget';

interface ResultsDashboardProps {
  progress: PlayerProgress;
  onReplayLast: () => void;
  onChangeScenario: () => void;
  onGoLearn: () => void;
}

function FormulaBlock({
  quadrant,
  value,
}: {
  quadrant: MatrixQuadrant;
  value: number;
}) {
  const styles: Record<MatrixQuadrant, string> = {
    TP: 'bg-emerald-500 text-white',
    TN: 'bg-sky-500 text-white',
    FP: 'bg-amber-500 text-white',
    FN: 'bg-rose-500 text-white',
  };

  return (
    <span
      className={`inline-flex items-center justify-center min-w-[34px] px-1.5 py-0.5 rounded font-mono-nums text-xs font-bold ${styles[quadrant]}`}
      title={`${quadrant}: ${value}`}
    >
      {quadrant} ({value})
    </span>
  );
}

export function ResultsDashboard({
  progress,
  onReplayLast,
  onChangeScenario,
  onGoLearn,
}: ResultsDashboardProps) {
  const hasLastRun = progress.lastRun !== null;
  const [viewMode, setViewMode] = useState<'last' | 'cumulative'>(
    hasLastRun ? 'last' : 'cumulative'
  );

  const activeRun = progress.lastRun;
  const activeCounts =
    viewMode === 'last' && activeRun ? activeRun.counts : progress.cumulativeCounts;
  const totalClassified =
    activeCounts.TP + activeCounts.FP + activeCounts.TN + activeCounts.FN;

  const rank = getPlayerRank(progress.totalXp);
  const metrics = calculateMetrics(activeCounts);

  const activeScenarioId =
    viewMode === 'last' && activeRun && activeRun.scenarioId !== 'mixto'
      ? activeRun.scenarioId
      : 'banca';
  const scenarioInfo = SCENARIOS[activeScenarioId];

  const personalizedTips =
    viewMode === 'last' && activeRun
      ? generatePersonalizedFeedback(activeRun.records)
      : [];

  const unlockedBadgeList = BADGES.filter((b) =>
    progress.unlockedBadges.includes(b.id)
  );

  if (totalClassified === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center space-y-5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Aún no hay resultados registrados
          </h1>
          <p className="text-slate-600 max-w-xl mx-auto">
            Completa tu primer reto de clasificación para ver aquí tu matriz de confusión
            consolidada, las fórmulas visuales y el impacto en el negocio.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onChangeScenario}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>Elegir escenario y jugar</span>
            </button>
            <button
              type="button"
              onClick={onGoLearn}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              <span>Repasar los 4 resultados</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const barItems = [
    {
      label: 'Accuracy (Exactitud)',
      metric: metrics.accuracy,
      color: 'bg-indigo-600',
    },
    {
      label: 'Precision (Precisión)',
      metric: metrics.precision,
      color: 'bg-emerald-600',
    },
    {
      label: 'Recall (Sensibilidad)',
      metric: metrics.recall,
      color: 'bg-sky-600',
    },
    {
      label: 'F1-Score',
      metric: metrics.f1Score,
      color: 'bg-violet-600',
    },
  ];

  const runTitle =
    viewMode === 'last' && activeRun
      ? activeRun.levelId === 'final'
        ? FINAL_LEVEL_DEF.title
        : `${SCENARIOS[activeRun.scenarioId === 'mixto' ? 'banca' : activeRun.scenarioId].shortName} · ${LEVELS[activeRun.levelId].numberLabel}: ${LEVELS[activeRun.levelId].title}`
      : 'Acumulado histórico de la sesión';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Cabecera */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            Panel de resultados y métricas · {runTitle}
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-1">
            Evaluación matemática y de negocio
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {hasLastRun && (
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('last')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'last'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Último reto
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cumulative')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'cumulative'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Acumulado total
              </button>
            </div>
          )}

          {hasLastRun && (
            <button
              type="button"
              onClick={onReplayLast}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Volver a jugar</span>
            </button>
          )}

          <button
            type="button"
            onClick={onChangeScenario}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors whitespace-nowrap"
          >
            <span>Cambiar de escenario</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Puntaje, Nivel y Contadores TP / FP / TN / FN */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">Puntaje total</div>
          <div className="font-mono-nums text-2xl font-bold text-indigo-700 mt-1">
            {progress.totalXp} XP
          </div>
          <div className="text-xs text-slate-500 mt-0.5">
            {viewMode === 'last' && activeRun ? `+${activeRun.xpEarned} XP en reto` : 'Sesión'}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">Nivel alcanzado</div>
          <div className="flex items-center gap-1.5 mt-1">
            <Trophy className="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
            <span className="font-display text-base font-bold text-slate-900 leading-tight">
              Nv. {rank.levelNumber} · {rank.title}
            </span>
          </div>
        </div>

        <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-emerald-800">
            <span>TP · Verd. Positivo</span>
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="font-mono-nums text-2xl font-bold text-emerald-950 mt-1">
            {activeCounts.TP}
          </div>
        </div>

        <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-amber-800">
            <span>FP · Falso Positivo</span>
            <AlertTriangle className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="font-mono-nums text-2xl font-bold text-amber-950 mt-1">
            {activeCounts.FP}
          </div>
        </div>

        <div className="bg-sky-50/70 border border-sky-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-sky-800">
            <span>TN · Verd. Negativo</span>
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="font-mono-nums text-2xl font-bold text-sky-950 mt-1">
            {activeCounts.TN}
          </div>
        </div>

        <div className="bg-rose-50/70 border border-rose-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-rose-800">
            <span>FN · Falso Negativo</span>
            <XCircle className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="font-mono-nums text-2xl font-bold text-rose-950 mt-1">
            {activeCounts.FN}
          </div>
        </div>
      </div>

      {/* Matriz consolidada + Gráfico comparativo + Interpretación */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Matriz de confusión consolidada
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Resumen de {totalClassified} clasificaciones evaluadas.
            </p>
          </div>
          <ConfusionMatrixWidget
            counts={activeCounts}
            positiveLabel={
              activeRun?.scenarioId === 'mixto' && viewMode === 'last'
                ? 'Positivo'
                : scenarioInfo.positiveLabel
            }
            negativeLabel={
              activeRun?.scenarioId === 'mixto' && viewMode === 'last'
                ? 'Negativo'
                : scenarioInfo.negativeLabel
            }
          />
        </div>

        <div className="lg:col-span-5 space-y-6">
          {/* Gráfico comparativo */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Comparativa de métricas
            </h2>

            <div className="space-y-4">
              {barItems.map((item) => {
                const pct = item.metric.isDefined
                  ? Math.round((item.metric.value ?? 0) * 100)
                  : 0;
                return (
                  <div key={item.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-700">{item.label}</span>
                      <span className="font-mono-nums font-bold text-slate-900">
                        {item.metric.formatted}
                      </span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 rounded-full ${
                          item.metric.isDefined ? item.color : 'bg-slate-300'
                        }`}
                        style={{ width: `${item.metric.isDefined ? pct : 0}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span>Tasa de Error Global (OER)</span>
              <span className="font-mono-nums font-semibold text-slate-900">
                {metrics.oer.formatted}
              </span>
            </div>
          </div>

          {/* Interpretación automática */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-2">
            <div className="text-xs font-semibold text-indigo-300">
              Interpretación automática del modelo
            </div>
            <h3 className="font-display text-lg font-bold">
              {metrics.interpretationTitle}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {metrics.interpretationBody}
            </p>
          </div>
        </div>
      </div>

      {/* 4 Tarjetas visuales con Fórmulas de Bloques + Explicación sencilla */}
      <section aria-labelledby="formulas-heading" className="space-y-4">
        <div>
          <h2 id="formulas-heading" className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Fórmulas visuales y significado práctico
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Cada bloque muestra exactamente qué celdas de la matriz entran en el numerador y
            denominador.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Accuracy */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Accuracy (Exactitud)
                </h3>
                <p className="text-xs text-slate-500">Proporción de aciertos totales</p>
              </div>
              <span className="font-mono-nums text-2xl font-bold text-indigo-700">
                {metrics.accuracy.formatted}
              </span>
            </div>

            {/* Ecuación visual por bloques */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center gap-2">
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <FormulaBlock quadrant="TP" value={activeCounts.TP} />
                <span className="font-bold text-slate-500">+</span>
                <FormulaBlock quadrant="TN" value={activeCounts.TN} />
              </div>
              <div className="w-full max-w-[280px] h-0.5 bg-slate-800" />
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <FormulaBlock quadrant="TP" value={activeCounts.TP} />
                <span className="font-bold text-slate-500">+</span>
                <FormulaBlock quadrant="TN" value={activeCounts.TN} />
                <span className="font-bold text-slate-500">+</span>
                <FormulaBlock quadrant="FP" value={activeCounts.FP} />
                <span className="font-bold text-slate-500">+</span>
                <FormulaBlock quadrant="FN" value={activeCounts.FN} />
              </div>
              <div className="font-mono-nums text-xs text-slate-500 mt-1">
                {metrics.accuracy.isDefined
                  ? `${metrics.accuracy.numerator} / ${metrics.accuracy.denominator}`
                  : metrics.accuracy.undefinedReason}
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>En lenguaje sencillo:</strong> De todos los casos evaluados, ¿qué
              porcentaje acertó el modelo?
            </p>
            <p className="text-xs sm:text-sm text-slate-600">
              <strong>En {scenarioInfo.shortName}:</strong> {scenarioInfo.metricExamples.accuracy}
            </p>
          </div>

          {/* Precision */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Precision (Precisión)
                </h3>
                <p className="text-xs text-slate-500">Confiabilidad al predecir Positivo</p>
              </div>
              <span className="font-mono-nums text-2xl font-bold text-emerald-700">
                {metrics.precision.formatted}
              </span>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center gap-2">
              <div className="flex items-center justify-center gap-1.5">
                <FormulaBlock quadrant="TP" value={activeCounts.TP} />
              </div>
              <div className="w-full max-w-[200px] h-0.5 bg-slate-800" />
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <FormulaBlock quadrant="TP" value={activeCounts.TP} />
                <span className="font-bold text-slate-500">+</span>
                <FormulaBlock quadrant="FP" value={activeCounts.FP} />
              </div>
              <div className="font-mono-nums text-xs text-slate-500 mt-1 text-center">
                {metrics.precision.isDefined
                  ? `${metrics.precision.numerator} / ${metrics.precision.denominator}`
                  : metrics.precision.undefinedReason}
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>En lenguaje sencillo:</strong> Cuando el modelo dice &ldquo;Positivo&rdquo;,
              ¿qué tan seguido tiene razón?
            </p>
            <p className="text-xs sm:text-sm text-slate-600">
              <strong>En {scenarioInfo.shortName}:</strong> {scenarioInfo.metricExamples.precision}
            </p>
          </div>

          {/* Recall */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Recall (Sensibilidad)
                </h3>
                <p className="text-xs text-slate-500">Capacidad de detectar los positivos reales</p>
              </div>
              <span className="font-mono-nums text-2xl font-bold text-sky-700">
                {metrics.recall.formatted}
              </span>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center gap-2">
              <div className="flex items-center justify-center gap-1.5">
                <FormulaBlock quadrant="TP" value={activeCounts.TP} />
              </div>
              <div className="w-full max-w-[200px] h-0.5 bg-slate-800" />
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <FormulaBlock quadrant="TP" value={activeCounts.TP} />
                <span className="font-bold text-slate-500">+</span>
                <FormulaBlock quadrant="FN" value={activeCounts.FN} />
              </div>
              <div className="font-mono-nums text-xs text-slate-500 mt-1 text-center">
                {metrics.recall.isDefined
                  ? `${metrics.recall.numerator} / ${metrics.recall.denominator}`
                  : metrics.recall.undefinedReason}
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>En lenguaje sencillo:</strong> De todos los casos positivos que existían en
              la realidad, ¿cuántos logró atrapar el modelo?
            </p>
            <p className="text-xs sm:text-sm text-slate-600">
              <strong>En {scenarioInfo.shortName}:</strong> {scenarioInfo.metricExamples.recall}
            </p>
          </div>

          {/* F1-Score */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  F1-Score
                </h3>
                <p className="text-xs text-slate-500">Media armónica entre Precision y Recall</p>
              </div>
              <span className="font-mono-nums text-2xl font-bold text-violet-700">
                {metrics.f1Score.formatted}
              </span>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center gap-2 text-center">
              <div className="font-mono-nums text-xs sm:text-sm font-semibold text-slate-800">
                2 × (Precision × Recall)
              </div>
              <div className="w-full max-w-[220px] h-0.5 bg-slate-800" />
              <div className="font-mono-nums text-xs sm:text-sm font-semibold text-slate-800">
                Precision + Recall
              </div>
              <div className="font-mono-nums text-xs text-slate-500 mt-1">
                {metrics.f1Score.isDefined
                  ? `2 × (${metrics.precision.formatted} × ${metrics.recall.formatted}) / (${metrics.precision.formatted} + ${metrics.recall.formatted})`
                  : metrics.f1Score.undefinedReason}
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>En lenguaje sencillo:</strong> Resume en un solo número si el modelo
              mantiene un buen equilibrio entre Precision y Recall. Si una cae a cero, el F1
              también cae.
            </p>
            <p className="text-xs sm:text-sm text-slate-600">
              <strong>En {scenarioInfo.shortName}:</strong> {scenarioInfo.metricExamples.f1}
            </p>
          </div>
        </div>
      </section>

      {/* Impacto de errores en el negocio + Retroalimentación personalizada + Insignias */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Cómo afectan los errores al negocio ({scenarioInfo.shortName})
          </h2>

          <div className="space-y-4">
            <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4">
              <div className="text-xs font-bold text-amber-800">
                Impacto de los Falsos Positivos (FP)
              </div>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                {scenarioInfo.fpBusinessImpact}
              </p>
            </div>

            <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-4">
              <div className="text-xs font-bold text-rose-800">
                Impacto de los Falsos Negativos (FN)
              </div>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                {scenarioInfo.fnBusinessImpact}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          {personalizedTips.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Retroalimentación personalizada
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {personalizedTips.map((tip) => (
                  <li key={tip} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Insignias obtenidas ({unlockedBadgeList.length}/{BADGES.length})
              </h2>
            </div>

            {unlockedBadgeList.length === 0 ? (
              <p className="text-sm text-slate-600">
                Aún no desbloqueas insignias en esta sesión. ¡Sigue clasificando casos para
                ganar tus primeros logros!
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {unlockedBadgeList.map((badge) => (
                  <div
                    key={badge.id}
                    className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-3.5 flex items-start gap-3"
                  >
                    <Award className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-sm font-bold text-slate-900">{badge.name}</div>
                      <div className="text-xs text-slate-600 mt-0.5">{badge.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
