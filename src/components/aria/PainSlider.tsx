import { Slider } from '@/src/components/ui/slider';
import { cn } from '@/src/lib/utils';

interface PainSliderProps {
  value: number;
  onChange: (val: number) => void;
  darkSurface?: boolean;
  className?: string;
}

export function getPainLabel(score: number): {
  label: string;
  tone: 'none' | 'mild' | 'moderate' | 'strong';
} {
  if (score === 0) return { label: 'No pain', tone: 'none' };
  if (score <= 3) return { label: 'Mild discomfort', tone: 'mild' };
  if (score <= 6) return { label: 'Moderate pain — let’s adjust', tone: 'moderate' };
  return { label: 'Strong pain — stop & check in', tone: 'strong' };
}

export function PainSlider({
  value,
  onChange,
  darkSurface = false,
  className,
}: PainSliderProps) {
  const { label, tone } = getPainLabel(value);

  const badgeTone =
    tone === 'strong'
      ? 'bg-[#FDECEF] text-[#B42343] border-[#B42343]/30'
      : tone === 'moderate'
        ? 'bg-[#C3F535] text-[#050505] border-[#050505]/20'
        : tone === 'mild'
          ? 'bg-[#CFE6BF] text-[#050505] border-[#050505]/15'
          : darkSurface
            ? 'bg-white/10 text-[#F8F9F8] border-white/15'
            : 'bg-[#EEF1EC] text-[#050505] border-[#050505]/10';

  return (
    <div
      className={cn(
        'rounded-[20px] border p-4',
        darkSurface
          ? 'bg-[#141414] border-white/12 text-[#F8F9F8]'
          : 'bg-white border-[#050505]/10 text-[#050505]',
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-display text-[28px] font-extrabold tabular-nums leading-none">
          {value} <span className="text-[16px] font-medium opacity-60">/ 10</span>
        </span>
        <span
          className={cn(
            'rounded-full border px-3 py-1 text-[13px] font-bold',
            badgeTone
          )}
        >
          {label}
        </span>
      </div>

      <div className="mt-3">
        <Slider
          min={0}
          max={10}
          step={1}
          value={[value]}
          aria-label="Pain level from 0 to 10"
          onValueChange={(vals) => onChange(vals[0] ?? 0)}
        />
      </div>

      <div
        className={cn(
          'mt-1 flex justify-between text-[13px] font-medium',
          darkSurface ? 'text-[#CFE6BF]' : 'text-[#404040]'
        )}
      >
        <span>0 · None</span>
        <span>3 · Mild</span>
        <span>6 · Moderate</span>
        <span>10 · Severe</span>
      </div>
    </div>
  );
}
