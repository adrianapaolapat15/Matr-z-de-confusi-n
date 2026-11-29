import { Award, Flame, RotateCcw, Trophy } from 'lucide-react';
import { useState } from 'react';
import { BADGES } from '../data/scenarios';
import { PlayerProgress } from '../types/game';
import { getPlayerRank } from '../utils/storage';

interface PlayerStatusStripProps {
  progress: PlayerProgress;
  onResetProgress: () => void;
  onOpenBadges?: () => void;
}

export function PlayerStatusStrip({
  progress,
  onResetProgress,
  onOpenBadges,
}: PlayerStatusStripProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const rank = getPlayerRank(progress.totalXp);

  const xpPercent = rank.nextXp
    ? Math.min(
        100,
        Math.round(((progress.totalXp - rank.minXp) / (rank.nextXp - rank.minXp)) * 100)
      )
    : 100;

  return (
    <section
      aria-label="Progreso del estudiante"
      className="bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
            <span className="font-semibold text-slate-900">
              Nivel {rank.levelNumber}: {rank.title}
            </span>
          </div>

          <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
            ·
          </span>

          <div className="flex items-center gap-2.5">
            <span className="font-mono-nums font-semibold text-slate-900">
              {progress.totalXp} XP
            </span>
            <div
              className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden"
              title={
                rank.nextXp
                  ? `${progress.totalXp} / ${rank.nextXp} XP para el siguiente nivel`
                  : 'Nivel máximo alcanzado'
              }
            >
              <div
                className="h-full bg-indigo-600 transition-all duration-300"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
            {rank.nextXp && (
              <span className="text-xs text-slate-500 font-mono-nums hidden lg:inline">
                Meta: {rank.nextXp} XP
              </span>
            )}
          </div>

          <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
            ·
          </span>

          <div className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
            <span>Racha actual:</span>
            <span className="font-mono-nums font-semibold text-slate-900">
              {progress.currentStreak}
            </span>
          </div>

          <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
            ·
          </span>

          <div className="flex items-center gap-1.5">
            <span>Retos completados:</span>
            <span className="font-mono-nums font-semibold text-slate-900">
              {progress.challengesCompleted}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {onOpenBadges && (
            <button
              type="button"
              onClick={onOpenBadges}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-indigo-700 hover:text-indigo-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
            >
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>
                Insignias ({progress.unlockedBadges.length}/{BADGES.length})
              </span>
            </button>
          )}

          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors whitespace-nowrap shrink-0"
              title="Reiniciar todo el progreso guardado"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reiniciar sesión</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-700 font-medium">¿Reiniciar progreso?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmingReset(false);
                }}
                className="px-2.5 py-1 bg-rose-600 text-white font-medium rounded hover:bg-rose-700 whitespace-nowrap"
              >
                Sí, borrar
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="px-2.5 py-1 bg-slate-100 text-slate-700 font-medium rounded hover:bg-slate-200 whitespace-nowrap"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
