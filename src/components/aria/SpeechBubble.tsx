import { Sparkles } from 'lucide-react';
import { Avatar } from './Avatar';
import { cn } from '@/src/lib/utils';

interface SpeechBubbleProps {
  message: string;
  helper?: string;
  showAvatar?: boolean;
  darkSurface?: boolean;
  className?: string;
}

export function SpeechBubble({
  message,
  helper,
  showAvatar = true,
  darkSurface = false,
  className,
}: SpeechBubbleProps) {
  return (
    <div className={cn('flex items-start gap-3', className)}>
      {showAvatar ? (
        <div className="flex flex-col items-center shrink-0">
          <Avatar state="speaking" size="sm" phase="main" />
          <span
            className={cn(
              'mt-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold',
              darkSurface
                ? 'bg-[#C3F535] text-[#050505]'
                : 'bg-[#CFE6BF] text-[#050505]'
            )}
          >
            <Sparkles className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
            AI coach
          </span>
        </div>
      ) : null}

      <div
        className={cn(
          'flex-1 rounded-[20px] px-4 py-3.5 border',
          darkSurface
            ? 'bg-[#141414] text-[#F8F9F8] border-white/14'
            : 'bg-white text-[#050505] border-[#050505]/10 shadow-[0_4px_16px_rgba(5,5,5,0.04)]'
        )}
      >
        <p className="text-[16px] leading-[24px] font-semibold">{message}</p>
        {helper ? (
          <p
            className={cn(
              'mt-1 text-[14px] leading-[20px]',
              darkSurface ? 'text-[#CFE6BF]' : 'text-[#404040]'
            )}
          >
            {helper}
          </p>
        ) : null}
      </div>
    </div>
  );
}
