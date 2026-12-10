import { useState } from 'react';
import { Mic, Repeat, Sparkles, User } from 'lucide-react';
import { AVATAR_IMAGES } from '@/src/data/workout';
import { AvatarState, Phase } from '@/src/types/session';
import { cn } from '@/src/lib/utils';

interface AvatarProps {
  state?: AvatarState;
  slot?: keyof typeof AVATAR_IMAGES;
  size?: 'sm' | 'md' | 'lg' | 'stage';
  phase?: Phase;
  caption?: string;
  exerciseName?: string;
  targetMuscle?: string;
  formCues?: string[];
  onListeningTap?: () => void;
  className?: string;
}

const PHASE_RING_COLORS: Record<Phase, string> = {
  warmup: 'ring-[#CFE6BF] border-[#CFE6BF]',
  main: 'ring-[#C3F535] border-[#C3F535]',
  cooldown: 'ring-[#CFE6BF] border-[#CFE6BF]',
};

export function Avatar({
  state = 'idle',
  slot = 'idle',
  size = 'md',
  phase = 'main',
  caption,
  exerciseName,
  targetMuscle,
  formCues,
  onListeningTap,
  className,
}: AvatarProps) {
  const [imgError, setImgError] = useState(false);
  const src = AVATAR_IMAGES[slot] ?? AVATAR_IMAGES.idle;

  // Stage variant used on Live Workout & Cool-down screens
  if (size === 'stage') {
    return (
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-[22px] bg-[#141414] border border-[#C3F535]/45 shadow-[0_10px_28px_rgba(5,5,5,0.32)]',
          className
        )}
      >
        <div className="relative h-[264px] w-full overflow-hidden bg-[#141414]">
          {!imgError ? (
            <img
              src={src}
              alt={
                exerciseName
                  ? `Aria demonstrating ${exerciseName}`
                  : 'Aria, your AI fitness coach'
              }
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1E1E1E] to-[#050505] text-[#F8F9F8]">
              <User className="h-14 w-14 text-[#CFE6BF]" strokeWidth={2} />
              <span className="mt-2 text-[14px] text-[#CFE6BF]">
                Aria demo view
              </span>
            </div>
          )}

          {/* Scrim for guaranteed legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/25 to-[#050505]/45"
          />

          {/* Top overlay: AI coach transparency tag + Loop demo */}
          <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#050505]/85 backdrop-blur-sm px-2.5 py-1 text-[12px] font-bold text-[#F8F9F8] border border-white/15">
              <Sparkles className="h-3.5 w-3.5 text-[#C3F535]" strokeWidth={2} aria-hidden="true" />
              AI coach
            </span>

            {state === 'demonstrating' ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C3F535] px-3 py-1 text-[12px] font-bold text-[#050505]">
                <Repeat className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                Loop demo
              </span>
            ) : null}
          </div>

          {/* Bottom overlay: Exercise info & form-cue chips */}
          <div className="absolute bottom-3 left-3 right-3 flex flex-col gap-2">
            {state === 'demonstrating' ? (
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#1C1C1C]/90 border border-white/15 px-2.5 py-1 text-[12px] font-semibold text-[#CFE6BF]">
                Aria is showing the move
              </span>
            ) : null}

            <div className="flex flex-wrap items-end justify-between gap-2">
              {exerciseName ? (
                <h2 className="font-display text-[22px] font-extrabold leading-tight text-[#F8F9F8]">
                  {exerciseName}
                </h2>
              ) : null}
              {targetMuscle ? (
                <span className="rounded-full bg-[#CFE6BF] px-3 py-1 text-[12px] font-bold text-[#050505]">
                  {targetMuscle}
                </span>
              ) : null}
            </div>

            {formCues && formCues.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {formCues.map((cue) => (
                  <span
                    key={cue}
                    className="rounded-full bg-[#050505]/85 border border-white/18 px-3 py-1 text-[13px] font-medium text-[#F8F9F8]"
                  >
                    {cue}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  // Portrait sizes
  const sizeClasses = {
    sm: 'h-12 w-12',
    md: 'h-16 w-16',
    lg: 'h-36 w-36',
  }[size];

  return (
    <div className={cn('flex flex-col items-center', className)}>
      <div className="relative">
        {state === 'speaking' ? (
          <div
            aria-hidden="true"
            className={cn(
              'animate-aria-ring absolute -inset-1.5 rounded-full border-[3px]',
              PHASE_RING_COLORS[phase]
            )}
          />
        ) : null}

        <div
          className={cn(
            'relative overflow-hidden rounded-full border-2 border-[#050505]/15 bg-[#CFE6BF]/40 shadow-sm',
            sizeClasses
          )}
        >
          {!imgError ? (
            <img
              src={src}
              alt="Aria, your AI fitness coach"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#CFE6BF] text-[#050505]">
              <User className="h-7 w-7" strokeWidth={2} />
            </div>
          )}
        </div>

        {size === 'lg' ? (
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-[#C3F535] border border-[#050505] px-3 py-0.5 text-[12px] font-bold text-[#050505] whitespace-nowrap shadow-xs">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
            AI coach
          </span>
        ) : null}
      </div>

      {state === 'speaking' && size === 'lg' ? (
        <div className="mt-4 flex flex-col items-center gap-1.5">
          <div
            aria-hidden="true"
            className="flex h-5 items-end justify-center gap-1"
          >
            <span className="animate-aria-bar-1 h-4 w-1 rounded-full bg-[#C3F535]" />
            <span className="animate-aria-bar-2 h-5 w-1 rounded-full bg-[#050505]" />
            <span className="animate-aria-bar-3 h-3.5 w-1 rounded-full bg-[#C3F535]" />
            <span className="animate-aria-bar-1 h-4.5 w-1 rounded-full bg-[#404040]" />
          </div>
          {caption ? (
            <p className="text-center text-[14px] font-medium text-[#404040]">
              “{caption}”
            </p>
          ) : null}
        </div>
      ) : null}

      {state === 'listening' ? (
        <button
          type="button"
          onClick={onListeningTap}
          className="mt-2 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#050505] px-4 py-2 text-[14px] font-semibold text-[#F8F9F8]"
        >
          <Mic className="h-4 w-4 text-[#C3F535]" strokeWidth={2} aria-hidden="true" />
          <span>Listening... say &apos;pause&apos;, &apos;too hard&apos; or &apos;pain&apos;</span>
        </button>
      ) : null}
    </div>
  );
}
