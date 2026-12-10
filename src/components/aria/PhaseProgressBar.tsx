import { Exercise, Phase } from '@/src/types/session';
import { cn } from '@/src/lib/utils';

interface PhaseProgressBarProps {
  exercises: Exercise[];
  currentIndex: number;
  nextExerciseName?: string;
  className?: string;
}

const PHASE_ACTIVE_COLORS: Record<Phase, string> = {
  warmup: 'bg-[#CFE6BF]',
  main: 'bg-[#C3F535]',
  cooldown: 'bg-[#F8F9F8]',
};

const PHASE_DONE_COLORS: Record<Phase, string> = {
  warmup: 'bg-[#CFE6BF]/55',
  main: 'bg-[#C3F535]/55',
  cooldown: 'bg-[#F8F9F8]/55',
};

export function PhaseProgressBar({
  exercises,
  currentIndex,
  nextExerciseName,
  className,
}: PhaseProgressBarProps) {
  return (
    <div className={cn('w-full', className)}>
      <div
        className="grid grid-cols-10 gap-1.5"
        role="progressbar"
        aria-valuenow={currentIndex + 1}
        aria-valuemin={1}
        aria-valuemax={exercises.length}
        aria-label={`Exercise ${currentIndex + 1} of ${exercises.length}`}
      >
        {exercises.map((ex, idx) => {
          const isCurrent = idx === currentIndex;
          const isDone = idx < currentIndex;
          return (
            <div
              key={ex.id}
              className={cn(
                'h-2 rounded-full transition-all duration-200',
                isCurrent
                  ? cn(PHASE_ACTIVE_COLORS[ex.phase], 'ring-2 ring-white/50')
                  : isDone
                    ? PHASE_DONE_COLORS[ex.phase]
                    : 'bg-[#404040]/60'
              )}
            />
          );
        })}
      </div>

      {nextExerciseName ? (
        <div className="mt-2 flex items-center justify-between text-[13px] text-[#CFE6BF]">
          <span className="truncate">
            Up next: <strong className="font-bold text-[#F8F9F8]">{nextExerciseName}</strong>
          </span>
          <span className="shrink-0 font-bold tabular-nums text-[#C3F535]">
            {currentIndex + 1} / {exercises.length}
          </span>
        </div>
      ) : null}
    </div>
  );
}
