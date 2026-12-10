import { Plus } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface RepCounterProps {
  currentRep: number;
  totalReps: number;
  currentSet: number;
  totalSets: number;
  perSide?: boolean;
  onIncrement?: () => void;
  className?: string;
}

export function RepCounter({
  currentRep,
  totalReps,
  currentSet,
  totalSets,
  perSide = false,
  onIncrement,
  className,
}: RepCounterProps) {
  return (
    <div className={cn('flex flex-col items-center text-center', className)}>
      <div className="flex items-baseline justify-center gap-2">
        <span className="font-display text-[68px] font-extrabold leading-[72px] tracking-tight text-[#F8F9F8] tabular-nums">
          {currentRep}
        </span>
        <span className="font-display text-[28px] font-bold text-[#CFE6BF] tabular-nums">
          / {totalReps}
        </span>
      </div>

      <div className="mt-1 flex items-center gap-2 text-[14px] font-semibold text-[#CFE6BF]">
        <span>{perSide ? 'reps per side' : 'reps'}</span>
        <span aria-hidden="true">·</span>
        <span>
          Set {currentSet} of {totalSets}
        </span>
      </div>

      {onIncrement ? (
        <button
          type="button"
          onClick={onIncrement}
          className="mt-2.5 inline-flex min-h-[48px] items-center gap-1.5 rounded-full bg-[#C3F535] px-5 py-2 text-[14px] font-extrabold text-[#050505] hover:bg-[#CEF855] active:scale-[0.98] transition-all cursor-pointer"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          <span>Count rep</span>
        </button>
      ) : null}
    </div>
  );
}
