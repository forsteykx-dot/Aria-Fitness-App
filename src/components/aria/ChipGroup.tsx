import { Check } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface ChipGroupProps {
  options: string[];
  selected: string[];
  onChange: (next: string[]) => void;
  multi?: boolean;
  darkSurface?: boolean;
  className?: string;
}

export function ChipGroup({
  options,
  selected,
  onChange,
  multi = true,
  darkSurface = false,
  className,
}: ChipGroupProps) {
  const toggle = (opt: string) => {
    if (multi) {
      if (selected.includes(opt)) {
        onChange(selected.filter((item) => item !== opt));
      } else {
        onChange([...selected, opt]);
      }
    } else {
      onChange([opt]);
    }
  };

  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {options.map((opt) => {
        const isSelected = selected.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() => toggle(opt)}
            aria-pressed={isSelected}
            className={cn(
              'inline-flex min-h-[48px] items-center gap-1.5 rounded-full border px-4 py-2 text-[14px] font-bold transition-all duration-150 cursor-pointer active:scale-[0.98]',
              darkSurface
                ? isSelected
                  ? 'bg-[#C3F535] text-[#050505] border-[#C3F535]'
                  : 'bg-[#1A1A1A] text-[#F8F9F8] border-white/15 hover:border-white/35'
                : isSelected
                  ? 'bg-[#050505] text-[#F8F9F8] border-[#050505]'
                  : 'bg-white text-[#050505] border-[#050505]/14 hover:border-[#050505]/35'
            )}
          >
            {isSelected ? (
              <Check
                className={cn(
                  'h-4 w-4 shrink-0',
                  darkSurface ? 'text-[#050505]' : 'text-[#C3F535]'
                )}
                strokeWidth={2.5}
                aria-hidden="true"
              />
            ) : null}
            <span>{opt}</span>
          </button>
        );
      })}
    </div>
  );
}
