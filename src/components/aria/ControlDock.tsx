import {
  AlertCircle,
  Pause,
  Play,
  SkipForward,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface ControlDockProps {
  muted: boolean;
  paused: boolean;
  simplified?: boolean;
  onToggleMute: () => void;
  onModify: () => void;
  onTogglePause: () => void;
  onSkip: () => void;
  onReportPain: () => void;
  className?: string;
}

export function ControlDock({
  muted,
  paused,
  simplified = false,
  onToggleMute,
  onModify,
  onTogglePause,
  onSkip,
  onReportPain,
  className,
}: ControlDockProps) {
  if (simplified) {
    return (
      <div className={cn('w-full space-y-2', className)}>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={onTogglePause}
            className="min-h-[56px] flex flex-col items-center justify-center gap-1 rounded-[20px] bg-[#C3F535] text-[#050505] font-bold text-[13px] cursor-pointer active:scale-[0.98] transition-transform"
          >
            {paused ? (
              <Play className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
            ) : (
              <Pause className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
            )}
            <span>{paused ? 'Resume' : 'Pause'}</span>
          </button>

          <button
            type="button"
            onClick={onSkip}
            className="min-h-[56px] flex flex-col items-center justify-center gap-1 rounded-[20px] bg-[#1C1C1C] text-[#F8F9F8] border border-white/15 font-bold text-[13px] cursor-pointer active:scale-[0.98] transition-transform"
          >
            <SkipForward className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            <span>Skip</span>
          </button>

          <button
            type="button"
            onClick={onReportPain}
            className="min-h-[56px] flex flex-col items-center justify-center gap-1 rounded-[20px] bg-[#F7E3E0] text-[#B42343] border border-[#B42343]/25 font-bold text-[13px] cursor-pointer active:scale-[0.98] transition-transform"
          >
            <AlertCircle className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            <span>Report pain</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('w-full space-y-2', className)}>
      <div className="grid grid-cols-5 items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleMute}
          aria-pressed={muted}
          className="min-h-[56px] flex flex-col items-center justify-center gap-1 rounded-[18px] bg-[#161616] text-[#F8F9F8] border border-white/14 text-[12px] font-semibold cursor-pointer active:scale-[0.97] transition-transform"
        >
          {muted ? (
            <VolumeX className="h-5 w-5 text-[#CFE6BF]" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Volume2 className="h-5 w-5 text-[#F8F9F8]" strokeWidth={2} aria-hidden="true" />
          )}
          <span>{muted ? 'Unmute' : 'Mute'}</span>
        </button>

        <button
          type="button"
          onClick={onModify}
          className="min-h-[56px] flex flex-col items-center justify-center gap-1 rounded-[18px] bg-[#161616] text-[#F8F9F8] border border-white/14 text-[12px] font-semibold cursor-pointer active:scale-[0.97] transition-transform"
        >
          <SlidersHorizontal className="h-5 w-5 text-[#CFE6BF]" strokeWidth={2} aria-hidden="true" />
          <span>Modify</span>
        </button>

        <button
          type="button"
          onClick={onTogglePause}
          className="min-h-[62px] flex flex-col items-center justify-center gap-1 rounded-[20px] bg-[#C3F535] text-[#050505] font-extrabold text-[13px] shadow-md cursor-pointer active:scale-[0.97] transition-transform"
        >
          {paused ? (
            <Play className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
          ) : (
            <Pause className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
          )}
          <span>{paused ? 'Resume' : 'Pause'}</span>
        </button>

        <button
          type="button"
          onClick={onSkip}
          className="min-h-[56px] flex flex-col items-center justify-center gap-1 rounded-[18px] bg-[#161616] text-[#F8F9F8] border border-white/14 text-[12px] font-semibold cursor-pointer active:scale-[0.97] transition-transform"
        >
          <SkipForward className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          <span>Skip</span>
        </button>

        <button
          type="button"
          onClick={onReportPain}
          className="min-h-[56px] flex flex-col items-center justify-center gap-1 rounded-[18px] bg-[#F7E3E0] text-[#B42343] border border-[#B42343]/30 text-[12px] font-bold cursor-pointer active:scale-[0.97] transition-transform px-1"
        >
          <AlertCircle className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
          <span className="leading-tight text-center">Pain</span>
        </button>
      </div>
    </div>
  );
}
