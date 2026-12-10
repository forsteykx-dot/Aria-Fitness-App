import { cn } from '@/src/lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  sublabel?: string;
  accent?: 'lime' | 'pistachio' | 'dark' | 'neutral';
  className?: string;
}

export function StatCard({
  label,
  value,
  sublabel,
  accent = 'neutral',
  className,
}: StatCardProps) {
  const cardBg = {
    lime: 'bg-[#C3F535] text-[#050505] border-[#050505]/10',
    pistachio: 'bg-[#EDF4E8] text-[#050505] border-[#CFE6BF]',
    dark: 'bg-[#050505] text-[#F8F9F8] border-[#050505]',
    neutral: 'bg-white text-[#050505] border-[#050505]/10',
  }[accent];

  const mutedText =
    accent === 'dark' ? 'text-[#CFE6BF]' : 'text-[#404040]';

  return (
    <div
      className={cn(
        'rounded-[20px] p-4 border shadow-[0_4px_16px_rgba(5,5,5,0.04)]',
        cardBg,
        className
      )}
    >
      <div className={cn('text-[13px] font-semibold', mutedText)}>{label}</div>
      <div className="mt-1 font-display text-[24px] font-extrabold leading-tight tabular-nums">
        {value}
      </div>
      {sublabel ? (
        <div className={cn('mt-1 text-[13px]', mutedText)}>{sublabel}</div>
      ) : null}
    </div>
  );
}
