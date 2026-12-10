import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Wind } from 'lucide-react';
import { WORKOUT_EXERCISES } from '@/src/data/workout';
import { useSession } from '@/src/context/SessionContext';
import { PhasePill } from '@/src/components/aria/PhasePill';
import { Avatar } from '@/src/components/aria/Avatar';
import { ControlDock } from '@/src/components/aria/ControlDock';
import { CaptionBar } from '@/src/components/aria/CaptionBar';
import { WorkoutSheets } from '@/src/components/workout/WorkoutSheets';
import { formatTime } from '@/src/components/aria/TimerRing';
import { cn } from '@/src/lib/utils';

export function CooldownPage() {
  const navigate = useNavigate();
  const {
    currentExercise,
    setExerciseIndex,
    captionsOn,
    muted,
    setMuted,
    activeSheet,
    setActiveSheet,
  } = useSession();

  const cooldownEx =
    currentExercise.phase === 'cooldown'
      ? currentExercise
      : WORKOUT_EXERCISES[8];

  const totalSec = cooldownEx.durationSec ?? 45;
  const [secondsLeft, setSecondsLeft] = useState(totalSec);
  const [breathCue, setBreathCue] = useState<'Inhale 4' | 'Exhale 6'>('Inhale 4');

  useEffect(() => {
    setSecondsLeft(cooldownEx.durationSec ?? 45);
  }, [cooldownEx.id, cooldownEx.durationSec]);

  useEffect(() => {
    let isInhale = true;
    setBreathCue('Inhale 4');
    const id = window.setInterval(() => {
      isInhale = !isInhale;
      setBreathCue(isInhale ? 'Inhale 4' : 'Exhale 6');
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (activeSheet !== null) return;
    if (secondsLeft <= 0) {
      handleNext();
      return;
    }
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, activeSheet]);

  const handleNext = () => {
    if (cooldownEx.index === 9) {
      setExerciseIndex(9);
    } else {
      navigate('/complete');
    }
  };

  const progressPct =
    totalSec > 0
      ? Math.max(0, Math.min(100, ((totalSec - secondsLeft) / totalSec) * 100))
      : 0;

  return (
    <div className="relative flex flex-1 flex-col justify-between bg-[#EDF4E8] px-4 pb-5 pt-4 text-[#050505] overflow-hidden">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-2">
        <PhasePill
          phase="cooldown"
          suffix={`Exercise ${cooldownEx.index} of ${WORKOUT_EXERCISES.length}`}
        />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#050505] px-3 py-1.5 text-[13px] font-bold text-[#CFE6BF]">
          <Wind className="h-4 w-4 text-[#C3F535]" strokeWidth={2.2} aria-hidden="true" />
          <span>Slow down</span>
        </span>
      </header>

      <main className="flex flex-1 flex-col justify-between py-3 space-y-3">
        {/* Heading */}
        <div className="px-1">
          <h1 className="font-display text-[24px] font-extrabold leading-[30px] text-[#050505]">
            Great work. Let&apos;s slow down.
          </h1>
          <p className="mt-0.5 text-[14px] font-medium text-[#404040]">
            Unhurried breathing and gentle release to close your session.
          </p>
        </div>

        {/* Stage Demo */}
        <Avatar
          state="demonstrating"
          slot="demo-4"
          size="stage"
          phase="cooldown"
          exerciseName={cooldownEx.name}
          targetMuscle={cooldownEx.targetMuscle}
          formCues={cooldownEx.formCues}
        />

        {/* Premium Ink Black Breathing & Timer Card matching app design language */}
        <div className="rounded-[24px] bg-[#050505] p-4 text-[#F8F9F8] shadow-[0_12px_30px_rgba(5,5,5,0.16)]">
          <div className="flex items-center gap-4">
            {/* Layered serene breathing orb (no harsh outline) */}
            <div className="relative flex h-[92px] w-[92px] shrink-0 items-center justify-center">
              <div
                aria-hidden="true"
                className="animate-aria-breathe absolute inset-0 rounded-full bg-[#CFE6BF]/18"
              />
              <div
                aria-hidden="true"
                className="animate-aria-breathe absolute inset-2.5 rounded-full bg-[#CFE6BF]/32"
              />
              <div className="relative z-10 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#C3F535] shadow-md">
                <span className="text-center text-[12px] font-extrabold leading-tight text-[#050505]">
                  {breathCue}
                </span>
              </div>
            </div>

            {/* Timer + cadence + smooth progress track */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#1C1C1C] px-2.5 py-0.5 text-[11px] font-bold text-[#CFE6BF]">
                  Inhale 4 · Exhale 6
                </span>
                <span className="text-[12px] font-semibold text-[#CFE6BF] tabular-nums">
                  {cooldownEx.index === 9 ? '1 of 2' : '2 of 2'}
                </span>
              </div>

              <div className="mt-1.5 text-[46px] font-extrabold leading-none tracking-tight text-[#F8F9F8] tabular-nums">
                {formatTime(secondsLeft)}
              </div>

              {/* Smooth progress bar */}
              <div
                className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#404040]/55"
                role="progressbar"
                aria-valuenow={secondsLeft}
                aria-valuemin={0}
                aria-valuemax={totalSec}
                aria-label="Cool-down stretch timer"
              >
                <div
                  className="h-full rounded-full bg-[#C3F535] transition-all duration-300 ease-linear"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live Caption (light airy card for contrast against breathing card) */}
        <CaptionBar
          text={cooldownEx.liveCoachingLine}
          enabled={captionsOn}
          lightSurface
        />

        {/* Cool-down 2-step indicator pills */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setExerciseIndex(8)}
            className={cn(
              'min-h-[44px] rounded-full px-3 py-2 text-[13px] font-bold flex items-center justify-center gap-1.5 border transition-colors cursor-pointer',
              cooldownEx.index === 9
                ? 'bg-[#050505] text-[#C3F535] border-[#050505]'
                : 'bg-white text-[#050505] border-[#050505]/12'
            )}
          >
            {cooldownEx.index === 10 ? (
              <Check className="h-3.5 w-3.5 text-[#050505]" strokeWidth={2.5} aria-hidden="true" />
            ) : null}
            <span>1. Cat-cow</span>
          </button>

          <button
            type="button"
            onClick={() => setExerciseIndex(9)}
            className={cn(
              'min-h-[44px] rounded-full px-3 py-2 text-[13px] font-bold flex items-center justify-center gap-1.5 border transition-colors cursor-pointer',
              cooldownEx.index === 10
                ? 'bg-[#050505] text-[#C3F535] border-[#050505]'
                : 'bg-white text-[#404040] border-[#050505]/12'
            )}
          >
            <span>2. Forward fold</span>
          </button>
        </div>
      </main>

      <footer className="pt-1">
        <ControlDock
          simplified
          muted={muted}
          paused={activeSheet === 'paused'}
          onToggleMute={() => setMuted(!muted)}
          onModify={() => setActiveSheet('modify')}
          onTogglePause={() =>
            setActiveSheet(activeSheet === 'paused' ? null : 'paused')
          }
          onSkip={handleNext}
          onReportPain={() => setActiveSheet('pain')}
        />
      </footer>

      <WorkoutSheets />
    </div>
  );
}
