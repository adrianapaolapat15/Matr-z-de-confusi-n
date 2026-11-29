import {
  Award,
  Brain,
  Briefcase,
  Flame,
  Lock,
  Search,
  Target,
  X,
} from 'lucide-react';
import { BADGES } from '../data/scenarios';
import { BadgeDefinition } from '../types/game';

interface BadgesModalProps {
  unlockedBadgeIds: string[];
  onClose: () => void;
}

const ICON_MAP: Record<BadgeDefinition['iconKey'], typeof Award> = {
  award: Award,
  target: Target,
  search: Search,
  flame: Flame,
  briefcase: Briefcase,
  brain: Brain,
};

export function BadgesModal({ unlockedBadgeIds, onClose }: BadgesModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badges-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="badges-modal-title"
              className="font-display text-2xl font-bold text-slate-900"
            >
              Insignias y logros
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Has desbloqueado {unlockedBadgeIds.length} de {BADGES.length} insignias
              disponibles.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de insignias"
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {BADGES.map((badge) => {
            const unlocked = unlockedBadgeIds.includes(badge.id);
            const Icon = ICON_MAP[badge.iconKey];

            return (
              <div
                key={badge.id}
                className={`rounded-xl border p-4 flex items-start gap-3.5 ${
                  unlocked
                    ? 'bg-indigo-50/50 border-indigo-200'
                    : 'bg-slate-50 border-slate-200 opacity-75'
                }`}
              >
                <span
                  className={`p-2.5 rounded-xl shrink-0 ${
                    unlocked
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {unlocked ? (
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Lock className="w-5 h-5" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <div className="text-sm font-bold text-slate-900">{badge.name}</div>
                  <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {badge.description}
                  </div>
                  <div
                    className={`text-[11px] font-semibold mt-2 ${
                      unlocked ? 'text-emerald-700' : 'text-slate-500'
                    }`}
                  >
                    {unlocked ? 'Desbloqueada' : 'Bloqueada'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
