import { useNavigate } from 'react-router-dom';
import {
  Captions,
  Clock,
  Dumbbell,
  HeartHandshake,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Avatar } from '@/src/components/aria/Avatar';
import { useSession } from '@/src/context/SessionContext';

export function WelcomePage() {
  const navigate = useNavigate();
  const { resetForNewSession } = useSession();

  const handleStart = () => {
    resetForNewSession();
    navigate('/assessment/1');
  };

  return (
    <div className="flex flex-1 flex-col justify-between bg-[#F8F9F8] px-5 pb-5 pt-3 text-[#050505]">
      {/* Top greeting header with circular Aria avatar */}
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-[28px] font-extrabold leading-[34px] text-[#050505]">
            Hi Alex,
          </h1>
          <p className="mt-0.5 text-[15px] font-medium text-[#404040]">
            I&apos;m Aria, your AI coach.
          </p>
        </div>

        <Avatar state="speaking" slot="idle" size="md" phase="main" />
      </header>

      {/* Dark Ink Black Featured Card with Electric Lime CTA */}
      <main className="flex flex-1 flex-col justify-evenly py-2">
        <div className="rounded-[26px] bg-[#050505] p-5 text-[#F8F9F8] shadow-[0_12px_32px_rgba(5,5,5,0.18)]">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8F9F8] px-3 py-1 text-[12px] font-bold text-[#050505]">
              <Sparkles className="h-3.5 w-3.5 text-[#050505]" strokeWidth={2.2} aria-hidden="true" />
              First session
            </span>
            <span className="text-[13px] font-semibold text-[#CFE6BF]">
              Beginner friendly
            </span>
          </div>

          <div className="mt-3.5 flex items-center justify-between gap-2.5">
            <div className="space-y-2.5 flex-1">
              <h2 className="font-display text-[24px] font-extrabold leading-[30px] text-[#F8F9F8]">
                Ready for your first session?
              </h2>
              <div className="space-y-1.5 text-[14px] text-[#CFE6BF]">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#C3F535] shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>15 min gentle pace</span>
                </div>
                <div className="flex items-center gap-2">
                  <HeartHandshake className="h-4 w-4 text-[#C3F535] shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>Full body · 10 moves</span>
                </div>
                <div className="flex items-center gap-2">
                  <Dumbbell className="h-4 w-4 text-[#C3F535] shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>No equipment needed</span>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <Avatar state="idle" slot="idle" size="lg" className="scale-90 origin-right" />
            </div>
          </div>

          <button
            type="button"
            onClick={handleStart}
            className="mt-5 flex min-h-[56px] w-full items-center justify-between rounded-full bg-[#C3F535] pl-6 pr-2 py-2 text-[#050505] text-[15px] font-extrabold tracking-wide hover:bg-[#CEF855] active:scale-[0.99] transition-all cursor-pointer"
          >
            <span>LET&apos;S GET STARTED</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#050505] text-[#C3F535]">
              <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* Pale Pistachio 3-step preview cards */}
        <div>
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="text-[14px] font-bold text-[#050505]">
              How today works
            </span>
            <span className="text-[13px] font-semibold text-[#404040]">
              3 simple steps
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-[18px] bg-[#EDF4E8] border border-[#CFE6BF] p-3">
              <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#050505] text-[12px] font-bold text-[#C3F535]">
                1
              </div>
              <div className="mt-2 text-[14px] font-bold leading-snug text-[#050505]">
                Check-in
              </div>
              <div className="text-[12px] text-[#404040]">8 quick Qs</div>
            </div>

            <div className="rounded-[18px] bg-[#CFE6BF] border border-[#050505]/10 p-3">
              <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#050505] text-[12px] font-bold text-[#C3F535]">
                2
              </div>
              <div className="mt-2 text-[14px] font-bold leading-snug text-[#050505]">
                Guided moves
              </div>
              <div className="text-[12px] text-[#050505]/80">At your pace</div>
            </div>

            <div className="rounded-[18px] bg-white border border-[#050505]/10 p-3">
              <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#050505] text-[12px] font-bold text-[#C3F535]">
                3
              </div>
              <div className="mt-2 text-[14px] font-bold leading-snug text-[#050505]">
                Cool down
              </div>
              <div className="text-[12px] text-[#404040]">Calm finish</div>
            </div>
          </div>
        </div>

        {/* Compact 2-column Safety & Comfort Strip tuned to fit 874px cleanly */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-[18px] bg-[#EDF4E8] border border-[#CFE6BF] p-3 flex items-start gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C3F535] text-[#050505]">
              <Captions className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="text-[13px] font-bold leading-tight text-[#050505]">
                Captions &amp; voice
              </div>
              <div className="mt-0.5 text-[12px] leading-snug text-[#404040]">
                Hands-free control
              </div>
            </div>
          </div>

          <div className="rounded-[18px] bg-white border border-[#050505]/10 p-3 flex items-start gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#050505] text-[#C3F535]">
              <ShieldCheck className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="text-[13px] font-bold leading-tight text-[#050505]">
                Zero pressure
              </div>
              <div className="mt-0.5 text-[12px] leading-snug text-[#404040]">
                Stop or swap anytime
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom caption */}
      <footer className="text-center">
        <p className="text-[14px] leading-[20px] text-[#404040]">
          I&apos;ll ask a few quick questions so today feels right for you.
        </p>
      </footer>
    </div>
  );
}
