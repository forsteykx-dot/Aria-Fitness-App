import { Phase } from '@/src/types/session';
import { cn } from '@/src/lib/utils';

interface TimerRingProps {
  secondsLeft: number;
  totalSeconds: number;
  phase?: Phase;
  label?: string;
  compact?: boolean;
  lightSurface?: boolean;
  className?: string;
}

const PHASE_STROKE: Record<Phase, string> = {
  warmup: '#CFE6BF',
  main: '#C3F535',
  cooldown: '#CFE6BF',
};

export function formatTime(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function TimerRing({
  secondsLeft,
  totalSeconds,
  phase = 'main',
  label,
  compact = false,
  lightSurface = false,
  className,
}: TimerRingProps) {
  const width = compact ? 216 : 256;
  const height = compact ? 102 : 116;
  const strokeWidth = 8;
  const rx = (height - strokeWidth) / 2;
  const innerW = width - strokeWidth;
  const innerH = height - strokeWidth;
  const straight = Math.max(0, innerW - innerH);
  const perimeter = 2 * straight + Math.PI * innerH;
  const ratio =
    totalSeconds > 0 ? Math.max(0, Math.min(1, secondsLeft / totalSeconds)) : 0;
  const dashOffset = perimeter * (1 - ratio);

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width, height }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${secondsLeft} seconds remaining`}
      >
        <rect
          x={strokeWidth / 2}
          y={strokeWidth / 2}
          width={innerW}
          height={innerH}
          rx={rx}
          ry={rx}
          fill={lightSurface ? '#F8F9F8' : '#141414'}
          stroke={lightSurface ? 'rgba(5, 5, 5, 0.1)' : 'rgba(248, 249, 248, 0.14)'}
          strokeWidth={strokeWidth}
        />
        <rect
          x={strokeWidth / 2}
          y={strokeWidth / 2}
          width={innerW}
          height={innerH}
          rx={rx}
          ry={rx}
          fill="none"
          stroke={PHASE_STROKE[phase]}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={perimeter}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-300 ease-linear"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span
          className={cn(
            'font-display font-extrabold tracking-tight tabular-nums',
            lightSurface ? 'text-[#050505]' : 'text-[#F8F9F8]',
            compact
              ? 'text-[54px] leading-[54px]'
              : 'text-[72px] leading-[72px]'
          )}
        >
          {formatTime(secondsLeft)}
        </span>
        {label ? (
          <span
            className={cn(
              'mt-1 text-[13px] font-semibold',
              lightSurface ? 'text-[#404040]' : 'text-[#CFE6BF]'
            )}
          >
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
