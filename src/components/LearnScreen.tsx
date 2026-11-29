import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { QUADRANT_CONCEPTS, QuadrantConcept } from '../data/scenarios';
import { MatrixCounts, MatrixQuadrant } from '../types/game';
import { calculateMetrics } from '../utils/metrics';
import { ConfusionMatrixWidget } from './ConfusionMatrixWidget';

interface LearnScreenProps {
  onContinueToPlay: () => void;
}

function QuadrantDiagramSvg({ concept }: { concept: QuadrantConcept }) {
  const colorMap: Record<
    MatrixQuadrant,
    { fill: string; stroke: string; badge: string; arrow: string }
  > = {
    TP: { fill: '#ECFDF5', stroke: '#059669', badge: '#047857', arrow: '#059669' },
    FP: { fill: '#FFFBEB', stroke: '#D97706', badge: '#B45309', arrow: '#D97706' },
    TN: { fill: '#F0F9FF', stroke: '#0284C7', badge: '#0369A1', arrow: '#0284C7' },
    FN: { fill: '#FFF1F2', stroke: '#E11D48', badge: '#BE123C', arrow: '#E11D48' },
  };
  const c = colorMap[concept.id];
  const isRealPos = concept.id === 'TP' || concept.id === 'FN';
  const isPredPos = concept.id === 'TP' || concept.id === 'FP';

  return (
    <svg
      viewBox="0 0 280 76"
      className="w-full h-auto"
      role="img"
      aria-label={`Diagrama visual de ${concept.title}`}
    >
      <rect
        x="2"
        y="8"
        width="104"
        height="58"
        rx="10"
        fill={isRealPos ? '#EEF2FF' : '#F8FAFC'}
        stroke={isRealPos ? '#6366F1' : '#94A3B8'}
        strokeWidth="1.5"
      />
      <text x="54" y="29" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748B">
        REALIDAD
      </text>
      <text x="54" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
        {isRealPos ? 'Positivo (+)' : 'Negativo (-)'}
      </text>

      <line
        x1="112"
        y1="37"
        x2="162"
        y2="37"
        stroke={c.arrow}
        strokeWidth="2.5"
        strokeDasharray={concept.isSuccess ? undefined : '4 3'}
      />
      <polygon points="162,32 171,37 162,42" fill={c.arrow} />

      <rect
        x="174"
        y="8"
        width="104"
        height="58"
        rx="10"
        fill={c.fill}
        stroke={c.stroke}
        strokeWidth="1.5"
      />
      <text x="226" y="29" textAnchor="middle" fontSize="10" fontWeight="600" fill={c.badge}>
        PREDICCIÓN
      </text>
      <text x="226" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
        {isPredPos ? 'Positivo (+)' : 'Negativo (-)'}
      </text>
    </svg>
  );
}

export function LearnScreen({ onContinueToPlay }: LearnScreenProps) {
  const [selectedQuadrant, setSelectedQuadrant] = useState<MatrixQuadrant>('TP');
  const [paradoxMode, setParadoxMode] = useState<'sesgado' | 'equilibrado'>('sesgado');

  const exampleCounts: MatrixCounts =
    paradoxMode === 'sesgado'
      ? { TP: 990, FN: 0, FP: 10, TN: 0 }
      : { TP: 550, FN: 0, FP: 0, TN: 450 };

  const paradoxMetrics = calculateMetrics(exampleCounts);

  const iconMap: Record<MatrixQuadrant, typeof CheckCircle2> = {
    TP: CheckCircle2,
    FP: AlertTriangle,
    TN: ShieldCheck,
    FN: XCircle,
  };

  const styleMap: Record<
    MatrixQuadrant,
    { border: string; bg: string; badgeText: string; activeRing: string }
  > = {
    TP: {
      border: 'border-emerald-200',
      bg: 'bg-emerald-50/40',
      badgeText: 'text-emerald-700',
      activeRing: 'ring-2 ring-emerald-500 border-emerald-400',
    },
    FP: {
      border: 'border-amber-200',
      bg: 'bg-amber-50/40',
      badgeText: 'text-amber-700',
      activeRing: 'ring-2 ring-amber-500 border-amber-400',
    },
    TN: {
      border: 'border-sky-200',
      bg: 'bg-sky-50/40',
      badgeText: 'text-sky-700',
      activeRing: 'ring-2 ring-sky-500 border-sky-400',
    },
    FN: {
      border: 'border-rose-200',
      bg: 'bg-rose-50/40',
      badgeText: 'text-rose-700',
      activeRing: 'ring-2 ring-rose-500 border-rose-400',
    },
  };

  const selectedConcept =
    QUADRANT_CONCEPTS.find((c) => c.id === selectedQuadrant) ?? QUADRANT_CONCEPTS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            Aprendizaje visual · Paso previo al juego
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-1">
            Conoce los cuatro resultados de la matriz
          </h1>
          <p className="mt-2 text-slate-600 max-w-2xl">
            Todo modelo de clasificación binaria combina lo que ocurre en la realidad con lo
            que predice el algoritmo. Haz clic en cualquier tarjeta o celda para explorarlos.
          </p>
        </div>

        <button
          type="button"
          onClick={onContinueToPlay}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <span>Ir a elegir escenario</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* 4 Tarjetas didácticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {QUADRANT_CONCEPTS.map((concept) => {
          const Icon = iconMap[concept.id];
          const s = styleMap[concept.id];
          const isSelected = selectedQuadrant === concept.id;

          return (
            <button
              key={concept.id}
              type="button"
              onClick={() => setSelectedQuadrant(concept.id)}
              className={`text-left rounded-2xl border p-6 transition-all bg-white ${
                isSelected ? s.activeRing : `${s.border} hover:border-slate-300`
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className={`text-xs font-semibold ${s.badgeText}`}>
                    {concept.realText} · {concept.predText}
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-900 mt-1">
                    {concept.title}
                  </h2>
                </div>
                <span className={`p-2.5 rounded-xl ${s.bg} ${s.badgeText} shrink-0`}>
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>

              <p className="mt-3 text-sm sm:text-base font-medium text-slate-800">
                {concept.definition}
              </p>

              {/* Representación gráfica */}
              <div className="mt-4 bg-slate-50 border border-slate-100 rounded-xl p-3">
                <QuadrantDiagramSvg concept={concept} />
              </div>

              <div className="mt-4 space-y-2.5 text-sm text-slate-600">
                <div>
                  <span className="font-semibold text-slate-900">Ejemplo cotidiano: </span>
                  {concept.everydayExample}
                </div>
                <div>
                  <span className="font-semibold text-slate-900">¿Por qué ocurre? </span>
                  {concept.whyItHappens}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Matriz de ejemplo interactiva + Paradoja del 99% */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Matriz de confusión interactiva
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Filas = Valores reales · Columnas = Valores predichos. Haz clic en una celda.
              </p>
            </div>

            <div
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
              role="group"
              aria-label="Cambiar ejemplo de matriz"
            >
              <button
                type="button"
                onClick={() => setParadoxMode('sesgado')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  paradoxMode === 'sesgado'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trampa del 99% (Gato/Perro)
              </button>
              <button
                type="button"
                onClick={() => setParadoxMode('equilibrado')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  paradoxMode === 'equilibrado'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Modelo equilibrado
              </button>
            </div>
          </div>

          <ConfusionMatrixWidget
            counts={exampleCounts}
            positiveLabel="Gato"
            negativeLabel="Perro"
            selectedQuadrant={selectedQuadrant}
            onSelectQuadrant={setSelectedQuadrant}
          />
        </div>

        <div className="lg:col-span-5 space-y-5 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
          <div>
            <div className="text-xs font-semibold text-indigo-700">
              Celda seleccionada: {selectedConcept.id}
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 mt-1">
              {selectedConcept.title}
            </h3>
            <p className="text-sm text-slate-700 mt-1.5">{selectedConcept.definition}</p>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-3">
            <h4 className="font-display text-base font-semibold text-slate-900">
              {paradoxMode === 'sesgado'
                ? '¿Por qué 99% de Accuracy puede engañar?'
                : '¿Qué cambia en un modelo equilibrado?'}
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {paradoxMode === 'sesgado'
                ? 'Con 990 gatos y 10 perros, si el modelo dice siempre "Gato" obtiene 99.0% de Accuracy, pero 0 Verdaderos Negativos (no detectó ningún perro). Por eso miramos Precision y Recall, no solo Accuracy.'
                : 'Con 550 gatos y 450 perros detectados correctamente (FP = 0 y FN = 0), tanto la Accuracy como la Precision, el Recall y el F1-Score alcanzan 100.0%.'}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-white border border-slate-200 rounded-lg p-3">
                <div className="text-xs text-slate-500">Accuracy global</div>
                <div className="font-mono-nums text-lg font-bold text-slate-900">
                  {paradoxMetrics.accuracy.formatted}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-3">
                <div className="text-xs text-slate-500">Error global (OER)</div>
                <div className="font-mono-nums text-lg font-bold text-slate-900">
                  {paradoxMetrics.oer.formatted}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-3">
                <div className="text-xs text-slate-500">Precision (Gato)</div>
                <div className="font-mono-nums text-lg font-bold text-slate-900">
                  {paradoxMetrics.precision.formatted}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-3">
                <div className="text-xs text-slate-500">Recall (Gato)</div>
                <div className="font-mono-nums text-lg font-bold text-slate-900">
                  {paradoxMetrics.recall.formatted}
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onContinueToPlay}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors"
          >
            <span>¡Listo! Elegir escenario para jugar</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
