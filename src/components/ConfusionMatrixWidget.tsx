import { AlertTriangle, CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import { MatrixCounts, MatrixQuadrant } from '../types/game';

interface ConfusionMatrixWidgetProps {
  counts: MatrixCounts;
  positiveLabel?: string;
  negativeLabel?: string;
  highlightedQuadrant?: MatrixQuadrant | null;
  onSelectQuadrant?: (q: MatrixQuadrant) => void;
  selectedQuadrant?: MatrixQuadrant | null;
  compact?: boolean;
  showExampleLabelsOnly?: boolean;
}

export function ConfusionMatrixWidget({
  counts,
  positiveLabel = 'Positivo',
  negativeLabel = 'Negativo',
  highlightedQuadrant = null,
  onSelectQuadrant,
  selectedQuadrant = null,
  compact = false,
  showExampleLabelsOnly = false,
}: ConfusionMatrixWidgetProps) {
  const realPositiveTotal = counts.TP + counts.FN;
  const realNegativeTotal = counts.FP + counts.TN;
  const predPositiveTotal = counts.TP + counts.FP;
  const predNegativeTotal = counts.FN + counts.TN;
  const grandTotal = realPositiveTotal + realNegativeTotal;

  const renderCell = (
    quadrant: MatrixQuadrant,
    title: string,
    subtitle: string,
    value: number
  ) => {
    const isHighlighted = highlightedQuadrant === quadrant;
    const isSelected = selectedQuadrant === quadrant;

    const palette: Record<
      MatrixQuadrant,
      { bg: string; border: string; text: string; accent: string; Icon: typeof CheckCircle2 }
    > = {
      TP: {
        bg: 'bg-emerald-50/90',
        border: 'border-emerald-300',
        text: 'text-emerald-950',
        accent: 'text-emerald-700',
        Icon: CheckCircle2,
      },
      FN: {
        bg: 'bg-rose-50/90',
        border: 'border-rose-300',
        text: 'text-rose-950',
        accent: 'text-rose-700',
        Icon: XCircle,
      },
      FP: {
        bg: 'bg-amber-50/90',
        border: 'border-amber-300',
        text: 'text-amber-950',
        accent: 'text-amber-700',
        Icon: AlertTriangle,
      },
      TN: {
        bg: 'bg-sky-50/90',
        border: 'border-sky-300',
        text: 'text-sky-950',
        accent: 'text-sky-700',
        Icon: ShieldCheck,
      },
    };

    const style = palette[quadrant];
    const Icon = style.Icon;

    const interactiveProps = onSelectQuadrant
      ? {
          role: 'button' as const,
          tabIndex: 0,
          onClick: () => onSelectQuadrant(quadrant),
          onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectQuadrant(quadrant);
            }
          },
        }
      : {};

    return (
      <div
        key={`${quadrant}-${value}`}
        {...interactiveProps}
        className={`rounded-xl border transition-all duration-200 flex flex-col justify-between ${
          compact ? 'p-3 min-h-[100px]' : 'p-4 min-h-[124px]'
        } ${style.bg} ${style.border} ${
          onSelectQuadrant ? 'cursor-pointer hover:brightness-[0.98]' : ''
        } ${isSelected ? 'ring-2 ring-indigo-600 ring-offset-2' : ''} ${
          isHighlighted ? 'animate-cell-flash ring-2 ring-indigo-500' : ''
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className={`font-display font-bold text-sm sm:text-base ${style.accent}`}>
            {quadrant}
          </span>
          <Icon className={`w-4 h-4 shrink-0 ${style.accent}`} aria-hidden="true" />
        </div>

        <div className="my-1.5">
          {!showExampleLabelsOnly ? (
            <div
              className={`font-mono-nums font-bold tracking-tight ${style.text} ${
                compact ? 'text-2xl' : 'text-3xl'
              }`}
            >
              {value}
            </div>
          ) : (
            <div className={`font-display font-semibold text-base sm:text-lg ${style.text}`}>
              {title}
            </div>
          )}
        </div>

        <div className="text-xs leading-snug text-slate-700">
          {!showExampleLabelsOnly && (
            <div className="font-semibold">{title}</div>
          )}
          <div className="text-slate-600">{subtitle}</div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[460px]">
        {/* Encabezado de columnas: PREDICCIÓN */}
        <div className="grid grid-cols-[120px_1fr_1fr_76px] gap-2 mb-2 items-end">
          <div className="text-[11px] font-semibold text-slate-400 tracking-wide pl-1">
            REAL \ PREDICCIÓN
          </div>
          <div className="col-span-2 text-center pb-1 border-b border-slate-200">
            <span className="text-xs font-bold tracking-wider text-slate-800">
              PREDICCIÓN DEL MODELO
            </span>
          </div>
          <div className="text-center text-xs font-semibold text-slate-500 pb-1">
            Total Real
          </div>
        </div>

        {/* Subencabezados de columna */}
        <div className="grid grid-cols-[120px_1fr_1fr_76px] gap-2 mb-2 items-center">
          <div />
          <div className="bg-slate-100 rounded-lg py-2 px-3 text-center border border-slate-200">
            <div className="text-[11px] font-semibold text-slate-500">PREDICCIÓN</div>
            <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
              Positivo ({positiveLabel})
            </div>
          </div>
          <div className="bg-slate-100 rounded-lg py-2 px-3 text-center border border-slate-200">
            <div className="text-[11px] font-semibold text-slate-500">PREDICCIÓN</div>
            <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
              Negativo ({negativeLabel})
            </div>
          </div>
          <div />
        </div>

        {/* Fila 1: REAL Positivo */}
        <div className="grid grid-cols-[120px_1fr_1fr_76px] gap-2 mb-2 items-stretch">
          <div className="bg-slate-100 rounded-lg px-3 py-2 flex flex-col justify-center border border-slate-200">
            <span className="text-[11px] font-semibold text-slate-500">REAL</span>
            <span className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
              Positivo
            </span>
            <span className="text-[11px] text-slate-600 truncate">{positiveLabel}</span>
          </div>

          {renderCell('TP', 'Verdadero Positivo', 'Acierto positivo', counts.TP)}
          {renderCell('FN', 'Falso Negativo', 'Error: omisión', counts.FN)}

          <div className="bg-slate-50 rounded-lg border border-slate-200 flex flex-col items-center justify-center p-2">
            <span className="font-mono-nums font-bold text-lg text-slate-900">
              {showExampleLabelsOnly ? 'TP+FN' : realPositiveTotal}
            </span>
            <span className="text-[11px] text-slate-500">Reales +</span>
          </div>
        </div>

        {/* Fila 2: REAL Negativo */}
        <div className="grid grid-cols-[120px_1fr_1fr_76px] gap-2 mb-2 items-stretch">
          <div className="bg-slate-100 rounded-lg px-3 py-2 flex flex-col justify-center border border-slate-200">
            <span className="text-[11px] font-semibold text-slate-500">REAL</span>
            <span className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
              Negativo
            </span>
            <span className="text-[11px] text-slate-600 truncate">{negativeLabel}</span>
          </div>

          {renderCell('FP', 'Falso Positivo', 'Error: falsa alarma', counts.FP)}
          {renderCell('TN', 'Verdadero Negativo', 'Acierto negativo', counts.TN)}

          <div className="bg-slate-50 rounded-lg border border-slate-200 flex flex-col items-center justify-center p-2">
            <span className="font-mono-nums font-bold text-lg text-slate-900">
              {showExampleLabelsOnly ? 'FP+TN' : realNegativeTotal}
            </span>
            <span className="text-[11px] text-slate-500">Reales -</span>
          </div>
        </div>

        {/* Fila de totales por columna */}
        <div className="grid grid-cols-[120px_1fr_1fr_76px] gap-2 items-center">
          <div className="text-right pr-2 text-xs font-semibold text-slate-500">
            Total Pred.
          </div>
          <div className="bg-slate-50 rounded-lg border border-slate-200 py-2 px-3 text-center">
            <span className="font-mono-nums font-bold text-base text-slate-900">
              {showExampleLabelsOnly ? 'TP+FP' : predPositiveTotal}
            </span>
            <span className="text-xs text-slate-500 ml-1.5">Pred. +</span>
          </div>
          <div className="bg-slate-50 rounded-lg border border-slate-200 py-2 px-3 text-center">
            <span className="font-mono-nums font-bold text-base text-slate-900">
              {showExampleLabelsOnly ? 'FN+TN' : predNegativeTotal}
            </span>
            <span className="text-xs text-slate-500 ml-1.5">Pred. -</span>
          </div>
          <div className="bg-slate-900 text-white rounded-lg py-2 px-2 text-center">
            <div className="font-mono-nums font-bold text-base">
              {showExampleLabelsOnly ? 'Total' : grandTotal}
            </div>
            <div className="text-[10px] text-slate-300">Casos</div>
          </div>
        </div>
      </div>
    </div>
  );
}
