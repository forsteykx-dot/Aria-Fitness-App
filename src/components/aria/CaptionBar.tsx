import { Captions } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface CaptionBarProps {
  text: string;
  enabled: boolean;
  lightSurface?: boolean;
  className?: string;
}

export function CaptionBar({
  text,
  enabled,
  lightSurface = false,
  className,
}: CaptionBarProps) {
  if (!enabled) return null;

  return (
    <div
      aria-live="polite"
      className={cn(
        'w-full rounded-[20px] px-4 py-3 text-center border',
        lightSurface
          ? 'bg-white border-[#050505]/10 shadow-[0_4px_16px_rgba(5,5,5,0.04)]'
          : 'bg-[#141414] border-white/14',
        className
      )}
    >
      <div className="flex items-center justify-center">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider',
            lightSurface
              ? 'bg-[#CFE6BF] text-[#050505]'
              : 'text-[#C3F535]'
          )}
        >
          <Captions className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          <span>Aria</span>
        </span>
      </div>
      <p
        className={cn(
          'mt-1.5 text-[16px] font-semibold leading-[22px]',
          lightSurface ? 'text-[#050505]' : 'text-[#F8F9F8]'
        )}
      >
        “{text}”
      </p>
    </div>
  );
}
