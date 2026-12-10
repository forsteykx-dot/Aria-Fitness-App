import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Plus, Wind } from 'lucide-react';
import { AVATAR_IMAGES, WORKOUT_EXERCISES } from '@/src/data/workout';
import { useSession } from '@/src/context/SessionContext';
import { PhasePill } from '@/src/components/aria/PhasePill';
import { formatTime } from '@/src/components/aria/TimerRing';
import { Button } from '@/src/components/ui/button';

export function RestPage() {
  const navigate = useNavigate();
  const { currentExercise, overrides } = useSession();
  const [secondsLeft, setSecondsLeft] = useState(20);
  const [totalSeconds, setTotalSeconds] = useState(20);

  const override = overrides[currentExercise.id] ?? 'default';
  const nextName =
    override === 'easier'
      ? currentExercise.easierVariation.name
      : override === 'harder'
        ? currentExercise.harderVariation.name
        : currentExercise.name;
  const nextPrescription =
    override === 'easier'
      ? currentExercise.easierVariation.prescription
      : override === 'harder'
        ? currentExercise.harderVariation.prescription
        : currentExercise.displayDuration;

  const proceed = () => {
    if (currentExercise.phase === 'cooldown') {
      navigate('/workout/cooldown');
    } else {
      navigate('/workout/live');
    }
  };

  useEffect(() => {
    if (secondsLeft <= 0) {
      proceed();
      return;
    }
    const id = window.setTimeout(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  const pct = totalSeconds > 0 ? Math.max(0, Math.min(100, (secondsLeft / totalSeconds) * 100)) : 0;

  return (
    <div className="flex flex-1 flex-col justify-between bg-[#F8F9F8] px-5 py-6 text-[#050505]">
      <header className="flex items-center justify-between">
        <PhasePill
          phase={currentExercise.phase}
          suffix={`Up next ${currentExercise.index} of ${WORKOUT_EXERCISES.length}`}
        />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF4E8] px-3 py-1 text-[13px] font-bold text-[#050505]">
          <Wind className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          Resting
        </span>
      </header>

      {/* Reference-style crisp Resting card matching image_c2bf7d48 */}
      <main className="my-6 space-y-5">
        <div className="rounded-[26px] bg-white border border-[#050505]/10 p-6 shadow-[0_10px_28px_rgba(5,5,5,0.06)] text-center space-y-4">
          <div>
            <h1 className="font-display text-[22px] font-extrabold text-[#050505]">
              Resting
            </h1>
            <p className="mt-1 text-[15px] text-[#404040]">
              Breathe in... and out
            </p>
          </div>

          <div className="font-display text-[68px] font-extrabold leading-none text-[#050505] tabular-nums">
            {formatTime(secondsLeft)}
          </div>

          {/* Horizontal Electric Lime progress bar matching reference Resting UI */}
          <div
            className="h-3.5 w-full overflow-hidden rounded-full bg-[#EDF4E8]"
            role="progressbar"
            aria-valuenow={secondsLeft}
            aria-valuemin={0}
            aria-valuemax={totalSeconds}
            aria-label="Rest timer"
          >
            <div
              className="h-full rounded-full bg-[#C3F535] transition-all duration-300 ease-linear"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="pt-2 space-y-2">
            <Button
              variant="soft"
              size="lg"
              className="w-full"
              onClick={() => {
                setSecondsLeft((s) => s + 10);
                setTotalSeconds((t) => t + 10);
              }}
            >
              <Plus className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              <span>Add 10 s</span>
            </Button>

            <Button
              variant="default"
              size="lg"
              className="w-full"
              onClick={proceed}
            >
              <span>I&apos;m ready</span>
              <ArrowRight className="h-5 w-5 text-[#C3F535]" strokeWidth={2.2} aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Next exercise preview card */}
        <div className="w-full rounded-[22px] bg-[#050505] p-4 text-left flex items-center gap-3.5 text-[#F8F9F8] shadow-md">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[16px] bg-[#141414] border border-[#C3F535]/40">
            <img
              src={
                AVATAR_IMAGES[
                  currentExercise.demoSlot === 'idle'
                    ? 'demo-1'
                    : currentExercise.demoSlot
                ]
              }
              alt={nextName}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="min-w-0 flex-1">
            <span className="inline-block rounded-full bg-[#C3F535] px-2.5 py-0.5 text-[12px] font-bold text-[#050505]">
              Up next · {nextPrescription}
            </span>
            <div className="mt-1.5 text-[17px] font-extrabold text-[#F8F9F8] leading-snug">
              {nextName}
            </div>
            <div className="mt-0.5 text-[13px] text-[#CFE6BF]">
              Cue: {currentExercise.formCues[0]}
            </div>
          </div>
        </div>
      </main>

      <div />
    </div>
  );
}
