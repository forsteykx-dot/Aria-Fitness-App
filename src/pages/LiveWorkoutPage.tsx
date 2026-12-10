import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Captions, ChevronLeft, ChevronRight, Mic, Volume2, VolumeX } from 'lucide-react';
import { WORKOUT_EXERCISES } from '@/src/data/workout';
import { useSession } from '@/src/context/SessionContext';
import { Avatar } from '@/src/components/aria/Avatar';
import { PhasePill } from '@/src/components/aria/PhasePill';
import { CaptionBar } from '@/src/components/aria/CaptionBar';
import { TimerRing } from '@/src/components/aria/TimerRing';
import { RepCounter } from '@/src/components/aria/RepCounter';
import { PhaseProgressBar } from '@/src/components/aria/PhaseProgressBar';
import { ControlDock } from '@/src/components/aria/ControlDock';
import { Toast } from '@/src/components/aria/Toast';
import { WorkoutSheets } from '@/src/components/workout/WorkoutSheets';
import { cn } from '@/src/lib/utils';

export function LiveWorkoutPage() {
  const navigate = useNavigate();
  const {
    currentExercise,
    nextExercise,
    exerciseIndex,
    setExerciseIndex,
    overrides,
    captionsOn,
    setCaptionsOn,
    muted,
    setMuted,
    activeSheet,
    setActiveSheet,
    skipCurrentExercise,
    toast,
    dismissToast,
    undoLastOverride,
  } = useSession();

  const override = overrides[currentExercise.id] ?? 'default';

  const activeName =
    override === 'easier'
      ? currentExercise.easierVariation.name
      : override === 'harder'
        ? currentExercise.harderVariation.name
        : currentExercise.name;

  const totalSec =
    override === 'easier' && currentExercise.easierVariation.durationSec
      ? currentExercise.easierVariation.durationSec
      : override === 'harder' && currentExercise.harderVariation.durationSec
        ? currentExercise.harderVariation.durationSec
        : currentExercise.durationSec ?? 30;

  const totalReps =
    override === 'easier' && currentExercise.easierVariation.reps
      ? currentExercise.easierVariation.reps
      : override === 'harder' && currentExercise.harderVariation.reps
        ? currentExercise.harderVariation.reps
        : currentExercise.reps ?? 10;

  const totalSets =
    override === 'easier' && currentExercise.easierVariation.sets
      ? currentExercise.easierVariation.sets
      : override === 'harder' && currentExercise.harderVariation.sets
        ? currentExercise.harderVariation.sets
        : currentExercise.sets ?? 1;

  const [secondsLeft, setSecondsLeft] = useState(totalSec);
  const [currentRep, setCurrentRep] = useState(
    currentExercise.id === 'bodyweight-squats' ? 8 : 1
  );
  const [currentSet, setCurrentSet] = useState(1);

  const isSheetBlocking = activeSheet !== null;

  useEffect(() => {
    setSecondsLeft(totalSec);
    setCurrentRep(currentExercise.id === 'bodyweight-squats' ? 8 : 1);
    setCurrentSet(1);
  }, [currentExercise.id, totalSec, totalReps]);

  useEffect(() => {
    if (isSheetBlocking || currentExercise.mode !== 'timer') return;
    if (secondsLeft <= 0) {
      if (currentSet < totalSets) {
        setCurrentSet((s) => s + 1);
        setSecondsLeft(totalSec);
      } else {
        advanceToNext();
      }
      return;
    }
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, isSheetBlocking, currentExercise.mode, currentSet, totalSets]);

  const advanceToNext = () => {
    if (exerciseIndex + 1 >= WORKOUT_EXERCISES.length) {
      navigate('/complete');
      return;
    }
    const upcoming = WORKOUT_EXERCISES[exerciseIndex + 1];
    setExerciseIndex(exerciseIndex + 1);
    if (upcoming.phase === 'cooldown') {
      navigate('/workout/cooldown');
    } else {
      navigate('/workout/rest');
    }
  };

  const handleCountRep = () => {
    if (currentRep < totalReps) {
      setCurrentRep((r) => r + 1);
    } else if (currentSet < totalSets) {
      setCurrentSet((s) => s + 1);
      setCurrentRep(1);
    } else {
      advanceToNext();
    }
  };

  return (
    <div className="relative flex flex-1 flex-col justify-between bg-[#050505] px-4 pb-4 pt-3 text-[#F8F9F8] overflow-hidden">
      {toast ? (
        <Toast
          message={toast.message}
          onUndo={toast.undoExerciseId ? undoLastOverride : undefined}
          onDismiss={dismissToast}
        />
      ) : null}

      {/* Top Bar */}
      <header className="flex items-center justify-between gap-2">
        <PhasePill
          phase={currentExercise.phase}
          suffix={`${currentExercise.index} of ${WORKOUT_EXERCISES.length}`}
          darkSurface
        />

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCaptionsOn(!captionsOn)}
            aria-pressed={captionsOn}
            className={cn(
              'inline-flex min-h-[44px] items-center gap-1 rounded-full border px-2.5 text-[12px] font-bold cursor-pointer',
              captionsOn
                ? 'bg-[#C3F535] text-[#050505] border-[#C3F535]'
                : 'bg-[#141414] text-[#CFE6BF] border-white/15'
            )}
          >
            <Captions className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            <span>CC</span>
          </button>

          <button
            type="button"
            onClick={() => setMuted(!muted)}
            aria-pressed={!muted}
            className={cn(
              'inline-flex min-h-[44px] items-center gap-1 rounded-full border px-2.5 text-[12px] font-bold cursor-pointer',
              !muted
                ? 'bg-[#1A1A1A] text-[#F8F9F8] border-white/20'
                : 'bg-transparent text-[#404040] border-white/12'
            )}
          >
            {muted ? (
              <VolumeX className="h-4 w-4 text-[#CFE6BF]" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#C3F535]" strokeWidth={2} aria-hidden="true" />
            )}
            <span>{muted ? 'Off' : 'Audio'}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 flex-col justify-between py-2.5 space-y-2.5">
        {/* Stage Avatar Demo with quick prev/next nav arrows matching reference carousel */}
        <div className="space-y-2">
          <Avatar
            state="demonstrating"
            slot={currentExercise.demoSlot}
            size="stage"
            phase={currentExercise.phase}
            exerciseName={activeName}
            targetMuscle={currentExercise.targetMuscle}
            formCues={currentExercise.formCues}
          />

          <div className="flex items-center justify-between px-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#161616] border border-white/12 px-3 py-1 text-[12px] font-bold text-[#CFE6BF]">
              Move {currentExercise.index}/{WORKOUT_EXERCISES.length}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous exercise"
                disabled={exerciseIndex === 0}
                onClick={() => setExerciseIndex(Math.max(0, exerciseIndex - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1A1A1A] border border-white/15 text-[#F8F9F8] disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
              </button>
              <button
                type="button"
                aria-label="Next exercise"
                onClick={skipCurrentExercise}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C3F535] text-[#050505] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
              </button>
            </div>
          </div>
        </div>

        {/* Caption Bar */}
        <CaptionBar
          text={currentExercise.liveCoachingLine}
          enabled={captionsOn}
        />

        {/* Centre Metric + Motivation */}
        <div className="flex flex-col items-center justify-center py-1">
          {currentExercise.mode === 'timer' ? (
            <TimerRing
              secondsLeft={secondsLeft}
              totalSeconds={totalSec}
              phase={currentExercise.phase}
              label={
                totalSets > 1 ? `Set ${currentSet} of ${totalSets}` : undefined
              }
              compact
            />
          ) : (
            <RepCounter
              currentRep={currentRep}
              totalReps={totalReps}
              currentSet={currentSet}
              totalSets={totalSets}
              perSide={currentExercise.perSide}
              onIncrement={handleCountRep}
            />
          )}

          <p className="mt-2 text-center text-[14px] font-medium text-[#CFE6BF]">
            {currentExercise.motivationLine}
          </p>
        </div>

        {/* 10-segment Phase Progress */}
        <PhaseProgressBar
          exercises={WORKOUT_EXERCISES}
          currentIndex={exerciseIndex}
          nextExerciseName={nextExercise?.name ?? 'Session complete'}
        />
      </main>

      {/* Voice hint + Control Dock */}
      <footer className="space-y-2 pt-1">
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setActiveSheet('modify')}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#161616] border border-white/14 px-3.5 py-1 text-[13px] font-medium text-[#CFE6BF] hover:text-[#F8F9F8] cursor-pointer"
          >
            <Mic className="h-3.5 w-3.5 text-[#C3F535]" strokeWidth={2.2} aria-hidden="true" />
            <span>Listening... say &apos;pause&apos;, &apos;too hard&apos; or &apos;pain&apos;</span>
          </button>
        </div>

        <ControlDock
          muted={muted}
          paused={activeSheet === 'paused'}
          onToggleMute={() => setMuted(!muted)}
          onModify={() => setActiveSheet('modify')}
          onTogglePause={() =>
            setActiveSheet(activeSheet === 'paused' ? null : 'paused')
          }
          onSkip={skipCurrentExercise}
          onReportPain={() => setActiveSheet('pain')}
        />
      </footer>

      <WorkoutSheets />
    </div>
  );
}
