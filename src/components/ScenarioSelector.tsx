import {
  ArrowRight,
  Building2,
  CheckCircle2,
  HeartPulse,
  ShoppingCart,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { FINAL_LEVEL_DEF, LEVELS, SCENARIOS } from '../data/scenarios';
import { LevelId, PlayerProgress, ScenarioId } from '../types/game';

interface ScenarioSelectorProps {
  selectedScenario: ScenarioId;
  selectedLevel: LevelId;
  progress: PlayerProgress;
  onSelectScenario: (id: ScenarioId) => void;
  onSelectLevel: (id: LevelId) => void;
  onStartGame: (scenarioId: ScenarioId, levelId: LevelId) => void;
}

const SCENARIO_ORDER: ScenarioId[] = ['banca', 'marketing', 'salud', 'ecommerce'];

const SCENARIO_ICONS: Record<ScenarioId, typeof Building2> = {
  banca: Building2,
  marketing: TrendingUp,
  salud: HeartPulse,
  ecommerce: ShoppingCart,
};

export function ScenarioSelector({
  selectedScenario,
  selectedLevel,
  progress,
  onSelectScenario,
  onSelectLevel,
  onStartGame,
}: ScenarioSelectorProps) {
  const activeScenario = SCENARIOS[selectedScenario];
  const levelList: ('nivel1' | 'nivel2' | 'nivel3')[] = ['nivel1', 'nivel2', 'nivel3'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      <div>
        <p className="text-sm font-semibold text-indigo-600">Configura tu entrenamiento</p>
        <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-1">
          Elige un contexto de negocio y nivel
        </h1>
        <p className="mt-2 text-slate-600 max-w-2xl">
          Selecciona una industria real para comprobar cómo cambian las consecuencias de
          los Falsos Positivos y Falsos Negativos.
        </p>
      </div>

      {/* 1. Selección de escenario */}
      <section aria-labelledby="scenarios-heading" className="space-y-4">
        <h2 id="scenarios-heading" className="font-display text-lg font-semibold text-slate-900">
          01. Contexto de negocio
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SCENARIO_ORDER.map((id) => {
            const sc = SCENARIOS[id];
            const Icon = SCENARIO_ICONS[id];
            const isSelected = selectedScenario === id;
            const completedInScenario = levelList.filter((lvl) =>
              progress.completedKeys.includes(`${id}:${lvl}`)
            ).length;

            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectScenario(id)}
                className={`text-left rounded-2xl border p-5 transition-all flex flex-col justify-between bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                  isSelected
                    ? 'border-indigo-600 ring-2 ring-indigo-600/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`p-2.5 rounded-xl ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-nums text-xs font-medium text-slate-500">
                      {completedInScenario}/3 niveles
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-slate-900 mt-4">
                    {sc.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {sc.tagline}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                  <div>
                    <span className="font-semibold text-emerald-700">Positivo (+):</span>{' '}
                    {sc.positiveLabel}
                  </div>
                  <div>
                    <span className="font-semibold text-sky-700">Negativo (-):</span>{' '}
                    {sc.negativeLabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Selección de nivel */}
      <section aria-labelledby="levels-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="levels-heading" className="font-display text-lg font-semibold text-slate-900">
            02. Nivel de dificultad · {activeScenario.shortName}
          </h2>
          <span className="text-xs sm:text-sm text-slate-500">
            {activeScenario.description}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {levelList.map((lvlId) => {
            const lvl = LEVELS[lvlId];
            const isSelected = selectedLevel === lvlId;
            const isDone = progress.completedKeys.includes(`${selectedScenario}:${lvlId}`);

            return (
              <button
                key={lvlId}
                type="button"
                onClick={() => onSelectLevel(lvlId)}
                className={`text-left rounded-2xl border p-5 transition-all bg-white flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                  isSelected
                    ? 'border-indigo-600 ring-2 ring-indigo-600/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-indigo-700">
                      {lvl.numberLabel} · {lvl.caseCount} casos
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        Completado
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 mt-1">
                    {lvl.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">{lvl.subtitle}</p>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    {lvl.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-600">
                  <span>Recompensa base</span>
                  <span className="font-mono-nums font-semibold text-indigo-700">
                    +{lvl.xpPerCorrect} XP / acierto
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* CTA principal + Desafío final */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-slate-500">Partida seleccionada</div>
            <div className="font-display text-lg font-bold text-slate-900 mt-0.5">
              {activeScenario.name} —{' '}
              {selectedLevel === 'final'
                ? FINAL_LEVEL_DEF.title
                : `${LEVELS[selectedLevel].numberLabel}: ${LEVELS[selectedLevel].title}`}
            </div>
            <p className="text-sm text-slate-600 mt-1">
              Clasifica cada caso arrastrando la tarjeta o tocando la zona correspondiente.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onStartGame(selectedScenario, selectedLevel)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <span>Iniciar reto ahora</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Evaluación integral</span>
            </div>
            <div className="font-display text-lg font-bold mt-1">Desafío Final</div>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              10 casos variados de negocios reales sin pistas inmediatas.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onStartGame(selectedScenario, 'final')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <Target className="w-4 h-4" aria-hidden="true" />
            <span>Ir al Desafío Final</span>
          </button>
        </div>
      </div>
    </div>
  );
}
