import { useMemo, useState } from 'react';
import { BadgesModal } from './components/BadgesModal';
import { GameArena } from './components/GameArena';
import { LearnScreen } from './components/LearnScreen';
import { PlayerStatusStrip } from './components/PlayerStatusStrip';
import { ResultsDashboard } from './components/ResultsDashboard';
import { ScenarioSelector } from './components/ScenarioSelector';
import { TopBar } from './components/TopBar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { getCasesForRun } from './data/scenarios';
import {
  AppStep,
  LevelId,
  MatrixQuadrant,
  PlayerProgress,
  ScenarioId,
  SessionRunResult,
} from './types/game';
import {
  clearPlayerProgress,
  loadPlayerProgress,
  savePlayerProgress,
} from './utils/storage';

export default function App() {
  const [step, setStep] = useState<AppStep>('welcome');
  const [selectedScenario, setSelectedScenario] = useState<ScenarioId>('banca');
  const [selectedLevel, setSelectedLevel] = useState<LevelId>('nivel1');
  const [runSeed, setRunSeed] = useState(1);
  const [progress, setProgress] = useState<PlayerProgress>(() => loadPlayerProgress());
  const [showBadgesModal, setShowBadgesModal] = useState(false);

  const activeLevel: LevelId = step === 'final' ? 'final' : selectedLevel;

  const activeCases = useMemo(
    () => getCasesForRun(selectedScenario, activeLevel),
    [selectedScenario, activeLevel, runSeed]
  );

  const updateAndSaveProgress = (updater: (prev: PlayerProgress) => PlayerProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      savePlayerProgress(next);
      return next;
    });
  };

  const evaluateBadges = (candidate: PlayerProgress, finishedLevel?: LevelId): string[] => {
    const unlocked = new Set(candidate.unlockedBadges);
    const newlyUnlocked: string[] = [];

    const check = (id: string, condition: boolean) => {
      if (condition && !unlocked.has(id)) {
        unlocked.add(id);
        newlyUnlocked.push(id);
      }
    };

    check(
      'primer_acierto',
      candidate.cumulativeCounts.TP + candidate.cumulativeCounts.TN >= 1
    );
    check('experto_tp', candidate.cumulativeCounts.TP >= 5);
    check(
      'detector_errores',
      candidate.cumulativeCounts.FP >= 1 && candidate.cumulativeCounts.FN >= 1
    );
    check('racha_imparable', candidate.bestStreak >= 5);
    check('explorador_negocios', candidate.scenariosPlayed.length >= 2);
    check(
      'maestro_matriz',
      finishedLevel === 'nivel3' || finishedLevel === 'final'
    );

    return newlyUnlocked;
  };

  const handleRecordStep = (
    quadrant: MatrixQuadrant,
    isCorrect: boolean,
    xpEarned: number
  ) => {
    updateAndSaveProgress((prev) => {
      const nextStreak = isCorrect ? prev.currentStreak + 1 : 0;
      const nextBestStreak = Math.max(prev.bestStreak, nextStreak);
      const nextCounts = {
        ...prev.cumulativeCounts,
        [quadrant]: prev.cumulativeCounts[quadrant] + 1,
      };

      const draft: PlayerProgress = {
        ...prev,
        totalXp: prev.totalXp + xpEarned,
        currentStreak: nextStreak,
        bestStreak: nextBestStreak,
        cumulativeCounts: nextCounts,
      };

      const newlyUnlocked = evaluateBadges(draft);
      if (newlyUnlocked.length > 0) {
        draft.unlockedBadges = [...draft.unlockedBadges, ...newlyUnlocked];
      }

      return draft;
    });
  };

  const handleCompleteRun = (result: SessionRunResult): string[] => {
    let newlyUnlockedInRun: string[] = [];

    updateAndSaveProgress((prev) => {
      const key =
        result.levelId === 'final'
          ? 'final'
          : `${result.scenarioId}:${result.levelId}`;
      const completedKeys = prev.completedKeys.includes(key)
        ? prev.completedKeys
        : [...prev.completedKeys, key];

      const scenariosPlayed =
        result.scenarioId !== 'mixto' &&
        !prev.scenariosPlayed.includes(result.scenarioId)
          ? [...prev.scenariosPlayed, result.scenarioId]
          : prev.scenariosPlayed;

      const draft: PlayerProgress = {
        ...prev,
        challengesCompleted: prev.challengesCompleted + 1,
        completedKeys,
        scenariosPlayed,
        lastRun: result,
      };

      newlyUnlockedInRun = evaluateBadges(draft, result.levelId);
      if (newlyUnlockedInRun.length > 0) {
        draft.unlockedBadges = [...draft.unlockedBadges, ...newlyUnlockedInRun];
        draft.lastRun = {
          ...result,
          newlyUnlockedBadges: newlyUnlockedInRun,
        };
      }

      return draft;
    });

    return newlyUnlockedInRun;
  };

  const handleNavigate = (target: AppStep) => {
    if (target === 'final') {
      setSelectedLevel('final');
      setRunSeed((s) => s + 1);
      setStep('final');
      return;
    }
    if (target === 'scenarios' && selectedLevel === 'final') {
      setSelectedLevel('nivel1');
    }
    setStep(target);
  };

  const handleStartGame = (scenarioId: ScenarioId, levelId: LevelId) => {
    setSelectedScenario(scenarioId);
    setSelectedLevel(levelId);
    setRunSeed((s) => s + 1);
    setStep(levelId === 'final' ? 'final' : 'play');
  };

  const handleRestartCurrentRun = () => {
    setRunSeed((s) => s + 1);
  };

  const handleReplayLast = () => {
    const last = progress.lastRun;
    if (!last) {
      setStep('scenarios');
      return;
    }
    if (last.scenarioId !== 'mixto') {
      setSelectedScenario(last.scenarioId);
    }
    setSelectedLevel(last.levelId);
    setRunSeed((s) => s + 1);
    setStep(last.levelId === 'final' ? 'final' : 'play');
  };

  const handleResetProgress = () => {
    const clean = clearPlayerProgress();
    setProgress(clean);
    setRunSeed((s) => s + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        currentStep={step}
        onNavigate={handleNavigate}
        onStartPrimary={() =>
          handleNavigate(progress.challengesCompleted === 0 ? 'learn' : 'scenarios')
        }
      />

      <PlayerStatusStrip
        progress={progress}
        onResetProgress={handleResetProgress}
        onOpenBadges={() => setShowBadgesModal(true)}
      />

      <main className="flex-1">
        {step === 'welcome' && (
          <WelcomeScreen
            progress={progress}
            onStartChallenge={() => setStep('learn')}
            onGoLearn={() => setStep('learn')}
            onOpenBadges={() => setShowBadgesModal(true)}
          />
        )}

        {step === 'learn' && (
          <LearnScreen onContinueToPlay={() => handleNavigate('scenarios')} />
        )}

        {step === 'scenarios' && (
          <ScenarioSelector
            selectedScenario={selectedScenario}
            selectedLevel={selectedLevel === 'final' ? 'nivel1' : selectedLevel}
            progress={progress}
            onSelectScenario={setSelectedScenario}
            onSelectLevel={setSelectedLevel}
            onStartGame={handleStartGame}
          />
        )}

        {(step === 'play' || step === 'final') && (
          <GameArena
            key={`${selectedScenario}-${activeLevel}-${runSeed}`}
            scenarioId={selectedScenario}
            levelId={activeLevel}
            cases={activeCases}
            currentGlobalStreak={progress.currentStreak}
            onRecordStep={handleRecordStep}
            onCompleteRun={handleCompleteRun}
            onViewResults={() => setStep('results')}
            onChangeScenario={() => handleNavigate('scenarios')}
            onRestartRun={handleRestartCurrentRun}
          />
        )}

        {step === 'results' && (
          <ResultsDashboard
            progress={progress}
            onReplayLast={handleReplayLast}
            onChangeScenario={() => handleNavigate('scenarios')}
            onGoLearn={() => setStep('learn')}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>Confusion Matrix Challenge · Aprende Machine Learning jugando</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setStep('learn')}
              className="hover:text-slate-900 transition-colors"
            >
              Guía de conceptos
            </button>
            <button
              type="button"
              onClick={() => setShowBadgesModal(true)}
              className="hover:text-slate-900 transition-colors"
            >
              Insignias
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('final')}
              className="hover:text-slate-900 transition-colors"
            >
              Desafío Final
            </button>
          </div>
        </div>
      </footer>

      {showBadgesModal && (
        <BadgesModal
          unlockedBadgeIds={progress.unlockedBadges}
          onClose={() => setShowBadgesModal(false)}
        />
      )}
    </div>
  );
}
