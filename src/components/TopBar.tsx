import { AppStep } from '../types/game';

interface TopBarProps {
  currentStep: AppStep;
  onNavigate: (step: AppStep) => void;
  onStartPrimary: () => void;
}

const NAV_ITEMS: { id: AppStep; label: string }[] = [
  { id: 'welcome', label: 'Inicio' },
  { id: 'learn', label: 'Aprende' },
  { id: 'scenarios', label: 'Jugar' },
  { id: 'final', label: 'Desafío Final' },
  { id: 'results', label: 'Resultados' },
];

export function TopBar({ currentStep, onNavigate, onStartPrimary }: TopBarProps) {
  const isPlayActive = currentStep === 'play' || currentStep === 'scenarios';

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('welcome')}
          className="text-left text-base sm:text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-md"
        >
          Confusion Matrix Challenge
        </button>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              item.id === 'scenarios' ? isPlayActive : currentStep === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-t-sm ${
                  active
                    ? 'text-indigo-700 border-indigo-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onStartPrimary}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-600"
          >
            Comenzar reto
          </button>
        </div>
      </div>

      {/* Navegación móvil compacta */}
      <nav
        aria-label="Navegación móvil"
        className="md:hidden border-t border-slate-100 px-3 py-1.5 flex items-center justify-between gap-1 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const active =
            item.id === 'scenarios' ? isPlayActive : currentStep === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
