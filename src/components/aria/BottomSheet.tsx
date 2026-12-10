import { ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  darkSurface?: boolean;
  className?: string;
}

export function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  darkSurface = false,
  className,
}: BottomSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 sm:absolute z-40 flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Adjustment options'}
    >
      <button
        type="button"
        aria-label="Close sheet"
        onClick={onClose}
        className="absolute inset-0 bg-[#050505]/65 backdrop-blur-[2px] cursor-default"
      />

      <div
        className={cn(
          'relative z-10 max-h-[88%] overflow-y-auto rounded-t-[28px] px-5 pb-6 pt-3 shadow-2xl phone-scroll',
          darkSurface
            ? 'bg-[#121212] text-[#F8F9F8] border-t border-white/15'
            : 'bg-white text-[#050505] border-t border-[#050505]/10',
          className
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            'mx-auto mb-3 h-1.5 w-10 rounded-full',
            darkSurface ? 'bg-white/25' : 'bg-[#050505]/15'
          )}
        />

        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            {title ? (
              <h2 className="font-display text-[20px] font-extrabold leading-tight">
                {title}
              </h2>
            ) : null}
            {subtitle ? (
              <p
                className={cn(
                  'mt-1 text-[14px] leading-[20px]',
                  darkSurface ? 'text-[#CFE6BF]' : 'text-[#404040]'
                )}
              >
                {subtitle}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={cn(
              'flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full transition-colors cursor-pointer shrink-0',
              darkSurface
                ? 'text-[#CFE6BF] hover:bg-white/10 hover:text-white'
                : 'text-[#404040] hover:bg-[#050505]/8 hover:text-[#050505]'
            )}
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}
