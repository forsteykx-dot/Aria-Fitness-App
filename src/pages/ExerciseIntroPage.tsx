import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { AVATAR_IMAGES, WORKOUT_EXERCISES } from '@/src/data/workout';
import { useSession } from '@/src/context/SessionContext';
import { PhasePill } from '@/src/components/aria/PhasePill';
import { Button } from '@/src/components/ui/button';

export function ExerciseIntroPage() {
  const navigate = useNavigate();
  const { currentExercise, overrides } = useSession();
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [autoPaused, setAutoPaused] = useState(false);

  const override = overrides[currentExercise.id] ?? 'default';
  const displayName =
    override === 'easier'
      ? currentExercise.easierVariation.name
      : override === 'harder'
        ? currentExercise.harderVariation.name
        : currentExercise.name;
  const displayPrescription =
    override === 'easier'
      ? currentExercise.easierVariation.prescription
      : override === 'harder'
        ? currentExercise.harderVariation.prescription
        : currentExercise.displayDuration;

  const goLive = () => {
    if (currentExercise.phase === 'cooldown') {
      navigate('/workout/cooldown');
    } else {
      navigate('/workout/live');
    }
  };

  useEffect(() => {
    if (autoPaused) return;
    if (secondsLeft <= 0) {
      goLive();
      return;
    }
    const timer = window.setTimeout(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, autoPaused]);

  return (
    <div className="flex flex-1 flex-col justify-between bg-[#050505] px-5 py-6 text-[#F8F9F8]">
      <header className="flex items-center justify-between gap-2">
        <PhasePill
          phase={currentExercise.phase}
          suffix={`Exercise ${currentExercise.index} of ${WORKOUT_EXERCISES.length}`}
          darkSurface
        />
        <button
          type="button"
          onClick={() => setAutoPaused((p) => !p)}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#1A1A1A] border border-white/15 px-3 text-[13px] font-bold text-[#F8F9F8] cursor-pointer"
        >
          {autoPaused ? (
            <>
              <Play className="h-4 w-4 text-[#C3F535]" strokeWidth={2.2} />
              <span>Resume</span>
            </>
          ) : (
            <>
              <Pause className="h-4 w-4 text-[#C3F535]" strokeWidth={2.2} />
              <span className="tabular-nums">Starting in {secondsLeft}s</span>
            </>
          )}
        </button>
      </header>

      <main className="my-6 flex flex-col items-center text-center space-y-5">
        <div className="text-[14px] font-bold uppercase tracking-wider text-[#CFE6BF]">
          Get in position
        </div>

        <div className="relative h-48 w-48 overflow-hidden rounded-[24px] border-2 border-[#C3F535]/60 bg-[#141414] shadow-xl">
          <img
            src={
              AVATAR_IMAGES[
                currentExercise.demoSlot === 'idle'
                  ? 'demo-1'
                  : currentExercise.demoSlot
              ]
            }
            alt={`Preview of ${displayName}`}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="space-y-2.5 max-w-[320px]">
          <h1 className="font-display text-[32px] font-extrabold leading-[38px] text-[#F8F9F8] text-balance">
            {displayName}
          </h1>
          <div className="inline-flex items-center rounded-full bg-[#C3F535] px-4 py-1.5 text-[17px] font-extrabold text-[#050505] tabular-nums">
            {displayPrescription}
          </div>
          <p className="pt-1 text-[16px] leading-[24px] text-[#CFE6BF]">
            {currentExercise.whyItMatters}
          </p>
        </div>
      </main>

      <footer className="space-y-2.5">
        <Button
          variant="lime"
          size="lg"
          className="w-full"
          onClick={goLive}
        >
          <span>I&apos;m ready</span>
          <ArrowRight className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
        </Button>
      </footer>
    </div>
  );
}
