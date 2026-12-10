import { useNavigate } from 'react-router-dom';
import { Award, Clock, Dumbbell, HeartHandshake, Play, Target } from 'lucide-react';
import { useSession } from '@/src/context/SessionContext';
import { Avatar } from '@/src/components/aria/Avatar';
import { SegmentedControl } from '@/src/components/aria/SegmentedControl';

export function ReturningWelcomePage() {
  const navigate = useNavigate();
  const { assessment, updateAssessment } = useSession();

  return (
    <div className="flex flex-1 flex-col justify-between bg-[#F8F9F8] px-5 py-6 text-[#050505] space-y-4">
      {/* Reference header matching Welcome back, Alex! */}
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-[26px] font-extrabold leading-[32px] text-[#050505]">
            Welcome back, Alex!
          </h1>
          <p className="text-[15px] font-medium text-[#404040]">
            Let&apos;s get moving today
          </p>
        </div>

        <Avatar state="speaking" slot="idle" size="md" phase="main" />
      </header>

      {/* 2x2 Pale Pistachio / Soft White stat grid matching reference */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-[20px] bg-white border border-[#050505]/8 p-3.5 shadow-[0_4px_14px_rgba(5,5,5,0.03)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium text-[#404040]">Last session</span>
            <Clock className="h-4 w-4 text-[#050505]" strokeWidth={2} aria-hidden="true" />
          </div>
          <div className="mt-1 font-display text-[22px] font-extrabold tabular-nums">
            15:12
          </div>
          <div className="text-[12px] text-[#404040]">10 of 10 moves</div>
        </div>

        <div className="rounded-[20px] bg-[#EDF4E8] border border-[#CFE6BF] p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium text-[#404040]">Milestone</span>
            <Award className="h-4 w-4 text-[#050505]" strokeWidth={2} aria-hidden="true" />
          </div>
          <div className="mt-1 font-display text-[22px] font-extrabold">
            Session 1
          </div>
          <div className="text-[12px] text-[#404040]">First complete</div>
        </div>

        <div className="rounded-[20px] bg-[#EDF4E8] border border-[#CFE6BF] p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium text-[#404040]">Saved goal</span>
            <Target className="h-4 w-4 text-[#050505]" strokeWidth={2} aria-hidden="true" />
          </div>
          <div className="mt-1 font-display text-[17px] font-extrabold leading-snug">
            {assessment.goal}
          </div>
        </div>

        <div className="rounded-[20px] bg-white border border-[#050505]/8 p-3.5 shadow-[0_4px_14px_rgba(5,5,5,0.03)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium text-[#404040]">Equipment</span>
            <Dumbbell className="h-4 w-4 text-[#050505]" strokeWidth={2} aria-hidden="true" />
          </div>
          <div className="mt-1 font-display text-[17px] font-extrabold leading-snug">
            No gear
          </div>
          <div className="text-[12px] text-[#404040]">Bodyweight</div>
        </div>
      </div>

      {/* Reference Ink Black Today's Session Card with Electric Lime CTA */}
      <div className="rounded-[26px] bg-[#050505] p-5 text-[#F8F9F8] shadow-[0_12px_30px_rgba(5,5,5,0.18)]">
        <span className="inline-flex items-center rounded-full bg-[#F8F9F8] px-3 py-1 text-[12px] font-bold text-[#050505]">
          Today&apos;s Session
        </span>

        <div className="mt-3 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-[24px] font-extrabold leading-tight">
              Full Body Gentle
            </h2>
            <div className="mt-2.5 space-y-1.5 text-[14px] text-[#CFE6BF]">
              <div className="flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 text-[#C3F535]" strokeWidth={2} aria-hidden="true" />
                <span>10 exercises</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#C3F535]" strokeWidth={2} aria-hidden="true" />
                <span>15 min guided</span>
              </div>
              <div className="flex items-center gap-2">
                <Dumbbell className="h-4 w-4 text-[#C3F535]" strokeWidth={2} aria-hidden="true" />
                <span>No equipment</span>
              </div>
            </div>
          </div>

          <Avatar state="idle" slot="idle" size="md" />
        </div>

        <button
          type="button"
          onClick={() => navigate('/readiness')}
          className="mt-5 flex min-h-[56px] w-full items-center justify-between rounded-full bg-[#C3F535] pl-6 pr-2 py-2 text-[#050505] font-display text-[15px] font-extrabold tracking-wide hover:bg-[#CEF855] active:scale-[0.99] transition-all cursor-pointer"
        >
          <span>START WORKOUT</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#050505] text-[#C3F535]">
            <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
          </span>
        </button>
      </div>

      {/* One-tap energy check-in */}
      <div className="rounded-[20px] bg-white border border-[#050505]/10 p-4">
        <SegmentedControl
          label="How is your energy today?"
          options={['Low', 'Okay', 'High'] as const}
          value={assessment.energy}
          onChange={(val) => updateAssessment('energy', val)}
        />
        <p className="mt-2 text-[13px] text-[#404040]">
          {assessment.energy === 'Low'
            ? "No problem — I'll dial today's plan to Gentle."
            : 'Today’s 15-minute no-equipment plan is ready for you.'}
        </p>
      </div>

      <button
        type="button"
        onClick={() => navigate('/')}
        className="min-h-[44px] text-center text-[14px] font-semibold text-[#404040] hover:text-[#050505] cursor-pointer"
      >
        Switch to first-time welcome
      </button>
    </div>
  );
}
