import { cn } from '@/src/lib/utils';

interface SegmentedControlProps<T extends string> {
  label?: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: SegmentedControlProps<T>) {
  return (
    <div className={cn('w-full', className)}>
      {label ? (
        <div className="mb-2 text-[14px] font-bold text-[#404040]">
          {label}
        </div>
      ) : null}
      <div
        role="radiogroup"
        aria-label={label}
        className="grid grid-cols-3 gap-1.5 rounded-full bg-[#EDF4E8] p-1.5 border border-[#050505]/8"
      >
        {options.map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(opt)}
              className={cn(
                'min-h-[48px] rounded-full px-2 py-2 text-[14px] font-bold transition-all duration-150 cursor-pointer',
                active
                  ? 'bg-[#050505] text-[#C3F535] shadow-xs'
                  : 'text-[#404040] hover:text-[#050505]'
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
