import { Flame, Sun, Wind } from 'lucide-react';
import { Phase } from '@/src/types/session';
import { cn } from '@/src/lib/utils';

interface PhasePillProps {
  phase: Phase;
  suffix?: string;
  darkSurface?: boolean;
  className?: string;
}

const PHASE_META: Record<
  Phase,
  {
    label: string;
    icon: typeof Sun;
    lightClass: string;
    darkClass: string;
  }
> = {
  warmup: {
    label: 'Warm-up',
    icon: Sun,
    lightClass: 'bg-[#CFE6BF] text-[#050505] border-[#050505]/12',
    darkClass: 'bg-[#CFE6BF] text-[#050505] border-[#CFE6BF]',
  },
  main: {
    label: 'Main workout',
    icon: Flame,
    lightClass: 'bg-[#C3F535] text-[#050505] border-[#050505]/15',
    darkClass: 'bg-[#C3F535] text-[#050505] border-[#C3F535]',
  },
  cooldown: {
    label: 'Cool-down',
    icon: Wind,
    lightClass: 'bg-[#F8F9F8] text-[#050505] border-[#050505]/18',
    darkClass: 'bg-[#F8F9F8] text-[#050505] border-[#F8F9F8]',
  },
};

export function PhasePill({
  phase,
  suffix,
  darkSurface = false,
  className,
}: PhasePillProps) {
  const meta = PHASE_META[phase];
  const Icon = meta.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-bold leading-none whitespace-nowrap shrink-0',
        darkSurface ? meta.darkClass : meta.lightClass,
        className
      )}
    >
      <Icon className="h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
      <span>{meta.label}</span>
      {suffix ? (
        <span className="opacity-75 font-semibold tabular-nums">· {suffix}</span>
      ) : null}
    </span>
  );
}
