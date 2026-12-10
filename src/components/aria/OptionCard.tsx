import { cn } from '@/src/lib/utils';

interface OptionCardProps {
  title: string;
  description?: string;
  selected?: boolean;
  onClick: () => void;
  className?: string;
}

export function OptionCard({
  title,
  description,
  selected = false,
  onClick,
  className,
}: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        'w-full min-h-[58px] rounded-[20px] px-4 py-3.5 text-left transition-all duration-150 border flex items-center justify-between gap-3 cursor-pointer active:scale-[0.99]',
        selected
          ? 'bg-[#EDF4E8] text-[#050505] border-[#050505] border-2 shadow-xs'
          : 'bg-white text-[#050505] border-[#050505]/12 hover:border-[#050505]/35',
        className
      )}
    >
      <div className="min-w-0 flex-1">
        <div className="text-[16px] font-bold leading-[24px]">{title}</div>
        {description ? (
          <div className="mt-0.5 text-[14px] leading-[20px] text-[#404040]">
            {description}
          </div>
        ) : null}
      </div>

      {/* Reference-style crisp circular radio indicator */}
      <span
        aria-hidden="true"
        className={cn(
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all',
          selected
            ? 'border-[6px] border-[#050505] bg-[#C3F535]'
            : 'border-2 border-[#404040]/35 bg-white'
        )}
      />
    </button>
  );
}
