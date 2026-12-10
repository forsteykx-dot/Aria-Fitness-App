import { CheckCircle2, RotateCcw } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface ToastProps {
  message: string;
  onUndo?: () => void;
  onDismiss?: () => void;
  className?: string;
}

export function Toast({ message, onUndo, onDismiss, className }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'absolute left-4 right-4 top-16 z-50 flex items-center justify-between gap-3 rounded-full bg-[#050505] px-4 py-2 text-[#F8F9F8] border border-[#C3F535]/50 shadow-xl',
        className
      )}
    >
      <div className="flex items-center gap-2 min-w-0">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#C3F535]" strokeWidth={2.2} aria-hidden="true" />
        <span className="text-[14px] font-semibold leading-[20px] truncate">
          {message}
        </span>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {onUndo ? (
          <button
            type="button"
            onClick={onUndo}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-full bg-[#C3F535] px-3 text-[13px] font-extrabold text-[#050505] hover:bg-[#CEF855] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
            <span>Undo</span>
          </button>
        ) : null}
        {onDismiss ? (
          <button
            type="button"
            onClick={onDismiss}
            className="min-h-[40px] px-2 text-[13px] font-medium text-[#CFE6BF] hover:text-white cursor-pointer"
          >
            Done
          </button>
        ) : null}
      </div>
    </div>
  );
}
