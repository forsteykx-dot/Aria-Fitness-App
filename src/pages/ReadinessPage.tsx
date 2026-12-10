import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Clock,
  Dumbbell,
  Flame,
  Play,
  SlidersHorizontal,
  Square,
  Target,
} from 'lucide-react';
import { WORKOUT_EXERCISES } from '@/src/data/workout';
import { useSession } from '@/src/context/SessionContext';
import { IntensityLevel } from '@/src/types/session';
import { Avatar } from '@/src/components/aria/Avatar';
import { PhasePill } from '@/src/components/aria/PhasePill';
import { SafetyCard } from '@/src/components/aria/SafetyCard';
import { SegmentedControl } from '@/src/components/aria/SegmentedControl';
import { Button } from '@/src/components/ui/button';

export function ReadinessPage() {
  const navigate = useNavigate();
  const {
    assessment,
    intensity,
    setIntensity,
    spaceChecked,
    setSpaceChecked,
    setExerciseIndex,
  } = useSession();

  const [listExpanded, setListExpanded] = useState(false);

  const isLowEnergyOrSore =
    assessment.energy === 'Low' || assessment.soreness === 'Quite sore';

  const handleStart = () => {
    setExerciseIndex(0);
    navigate('/workout/intro');
  };

  return (
    <div className="flex flex-1 flex-col bg-[#F8F9F8] text-[#050505]">
      {/* Header matching reference Program Builder screen */}
      <header className="px-5 pt-6 pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-[26px] font-extrabold leading-[32px] text-[#050505]">
              Your Plan, Alex
            </h1>
            <p className="mt-1 text-[14px] leading-[20px] text-[#404040]">
              Built for {assessment.goal.toLowerCase()}, {assessment.energy.toLowerCase()} energy, and no equipment.
            </p>
          </div>
          <Avatar state="idle" size="sm" />
        </div>

        {/* Phase pills row matching reference multi-pill header */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#CFE6BF] px-3 py-1 text-[12px] font-bold text-[#050505]">
            WARM-UP 3 MIN
          </span>
          <span className="rounded-full bg-[#C3F535] px-3 py-1 text-[12px] font-bold text-[#050505]">
            MAIN 9 MIN
          </span>
          <span className="rounded-full bg-white border border-[#050505]/12 px-3 py-1 text-[12px] font-bold text-[#050505]">
            COOL-DOWN 3 MIN
          </span>
        </div>
      </header>

      {/* Main stacked cards matching Program Stats reference */}
      <main className="flex-1 px-5 py-2 space-y-3.5">
        {isLowEnergyOrSore ? (
          <div className="rounded-[18px] bg-[#C3F535]/35 border border-[#050505]/15 px-4 py-2.5 text-[14px] font-semibold text-[#050505]">
            Aria suggests <strong>Gentle</strong> today to match your check-in.
          </div>
        ) : null}

        {/* Stacked white rows inside Pale Pistachio container matching "Program Stats" */}
        <div className="rounded-[24px] bg-[#EDF4E8] border border-[#CFE6BF] p-3.5 space-y-2">
          <div className="px-1 text-[14px] font-bold text-[#050505]">
            Session Specs
          </div>

          <div className="rounded-[16px] bg-white px-4 py-3 flex items-center justify-between border border-[#050505]/6">
            <div>
              <div className="text-[12px] font-medium text-[#404040]">Duration</div>
              <div className="text-[16px] font-extrabold text-[#050505] tabular-nums">
                15 Minutes
              </div>
            </div>
            <Clock className="h-5 w-5 text-[#050505]" strokeWidth={2} aria-hidden="true" />
          </div>

          <div className="rounded-[16px] bg-white px-4 py-3 flex items-center justify-between border border-[#050505]/6">
            <div>
              <div className="text-[12px] font-medium text-[#404040]">Focus</div>
              <div className="text-[16px] font-extrabold text-[#050505]">
                Full Body ({intensity})
              </div>
            </div>
            <Target className="h-5 w-5 text-[#050505]" strokeWidth={2} aria-hidden="true" />
          </div>

          <div className="rounded-[16px] bg-white px-4 py-3 flex items-center justify-between border border-[#050505]/6">
            <div>
              <div className="text-[12px] font-medium text-[#404040]">Moves</div>
              <div className="text-[16px] font-extrabold text-[#050505] tabular-nums">
                10 Exercises (3 phases)
              </div>
            </div>
            <Flame className="h-5 w-5 text-[#050505]" strokeWidth={2} aria-hidden="true" />
          </div>

          <div className="rounded-[16px] bg-white px-4 py-3 flex items-center justify-between border border-[#050505]/6">
            <div>
              <div className="text-[12px] font-medium text-[#404040]">Equipment</div>
              <div className="text-[16px] font-extrabold text-[#050505]">
                None required
              </div>
            </div>
            <Dumbbell className="h-5 w-5 text-[#050505]" strokeWidth={2} aria-hidden="true" />
          </div>
        </div>

        {/* Intensity selector */}
        <div className="rounded-[20px] bg-white border border-[#050505]/10 p-4">
          <SegmentedControl<IntensityLevel>
            label="Today's pace"
            options={['Gentle', 'Steady', 'Energised']}
            value={intensity}
            onChange={setIntensity}
          />
        </div>

        {/* Collapsible 10-exercise list */}
        <div className="rounded-[20px] bg-white border border-[#050505]/10 overflow-hidden">
          <button
            type="button"
            onClick={() => setListExpanded((v) => !v)}
            aria-expanded={listExpanded}
            className="flex min-h-[54px] w-full items-center justify-between px-4 py-3 text-left cursor-pointer"
          >
            <div>
              <div className="text-[15px] font-bold text-[#050505]">
                All 10 exercises
              </div>
              <div className="text-[13px] text-[#404040]">
                Tap to inspect moves and timings
              </div>
            </div>
            {listExpanded ? (
              <ChevronUp className="h-5 w-5 text-[#404040]" strokeWidth={2} />
            ) : (
              <ChevronDown className="h-5 w-5 text-[#404040]" strokeWidth={2} />
            )}
          </button>

          {listExpanded ? (
            <div className="border-t border-[#050505]/8 divide-y divide-[#050505]/8">
              {WORKOUT_EXERCISES.map((ex) => (
                <div
                  key={ex.id}
                  className="flex items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] font-bold text-[#404040] tabular-nums">
                        {String(ex.index).padStart(2, '0')}
                      </span>
                      <span className="text-[15px] font-bold text-[#050505] truncate">
                        {ex.name}
                      </span>
                    </div>
                    <div className="mt-1">
                      <PhasePill phase={ex.phase} className="py-1 px-2.5 text-[12px]" />
                    </div>
                  </div>
                  <span className="shrink-0 text-[14px] font-bold text-[#050505] tabular-nums">
                    {ex.displayDuration}
                  </span>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* Safety reminder */}
        <SafetyCard
          title="Before we start"
          body="Move at your own pace. Stop anytime something doesn't feel right. I'm an AI coach, not a medical professional."
        />

        {/* Space check */}
        <button
          type="button"
          onClick={() => setSpaceChecked(!spaceChecked)}
          aria-pressed={spaceChecked}
          className="w-full min-h-[56px] rounded-[20px] bg-white border border-[#050505]/14 px-4 py-3 flex items-center gap-3 text-left cursor-pointer"
        >
          {spaceChecked ? (
            <CheckSquare
              className="h-6 w-6 shrink-0 text-[#050505] fill-[#C3F535]"
              strokeWidth={2}
              aria-hidden="true"
            />
          ) : (
            <Square
              className="h-6 w-6 shrink-0 text-[#404040]"
              strokeWidth={2}
              aria-hidden="true"
            />
          )}
          <div>
            <div className="text-[15px] font-bold text-[#050505]">
              I have about 2 m × 2 m clear.
            </div>
            <div className="text-[13px] text-[#404040]">
              Prop your phone where you can see Aria from 1–2 m away.
            </div>
          </div>
        </button>
      </main>

      {/* Reference-style dual bottom pills: soft outline + Ink Black primary */}
      <footer className="px-5 py-4 space-y-2 border-t border-[#050505]/8 bg-[#F8F9F8]">
        <Button
          variant="outline"
          size="default"
          className="w-full"
          onClick={() => navigate('/assessment/1')}
        >
          <SlidersHorizontal className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Edit my setup</span>
        </Button>

        <Button
          variant={spaceChecked ? 'lime' : 'default'}
          size="lg"
          className="w-full"
          disabled={!spaceChecked}
          onClick={handleStart}
        >
          <Play className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
          <span>Start session</span>
        </Button>

        {!spaceChecked ? (
          <p className="text-center text-[13px] text-[#404040]">
            Confirm your 2 m × 2 m space above to start.
          </p>
        ) : null}
      </footer>
    </div>
  );
}
