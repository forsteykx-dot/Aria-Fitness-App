import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { BookmarkCheck, HeartPulse, PhoneCall, Wind } from 'lucide-react';
import { RedFlagVariant } from '@/src/types/session';
import { Button } from '@/src/components/ui/button';

const VARIANT_COPY: Record<
  RedFlagVariant,
  {
    badge: string;
    context: string;
    allowBreathing: boolean;
  }
> = {
  A: {
    badge: 'In-session safety check',
    context:
      'You reported chest discomfort, dizziness, or shortness of breath at rest. Stopping movement right away is the safest choice.',
    allowBreathing: false,
  },
  B: {
    badge: 'Pain check · 7/10 or sudden',
    context:
      'You noted strong or sudden pain during your session. Rest today and avoid pushing through pain.',
    allowBreathing: true,
  },
  C: {
    badge: 'Pre-session clearance check',
    context:
      'Based on your check-in (strong pain, recent surgery, or pregnancy without clearance), let’s pause until a healthcare professional gives you the go-ahead.',
    allowBreathing: true,
  },
};

export function RedFlagPage() {
  const { variant: paramVariant } = useParams();
  const navigate = useNavigate();

  const variant: RedFlagVariant =
    paramVariant === 'A' || paramVariant === 'B' || paramVariant === 'C'
      ? paramVariant
      : 'A';

  const meta = VARIANT_COPY[variant];
  const [breathingActive, setBreathingActive] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  return (
    <div className="flex flex-1 flex-col justify-between bg-[#FDECEF] px-5 py-6 text-[#B42343]">
      <header className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#B42343]/25 px-3.5 py-1.5 text-[13px] font-bold text-[#B42343]">
          <HeartPulse className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>{meta.badge}</span>
        </span>
      </header>

      <main className="my-5 space-y-4">
        <h1 className="font-display text-[28px] font-extrabold leading-[36px] text-[#B42343] text-balance">
          Let&apos;s stop here. Your safety comes first.
        </h1>

        <div className="rounded-[22px] bg-white border border-[#B42343]/20 p-4 space-y-3 text-[#050505]">
          <p className="text-[16px] font-semibold leading-[24px]">
            {meta.context}
          </p>
          <p className="text-[15px] leading-[22px] text-[#404040]">
            Symptoms like chest pain, dizziness, trouble breathing at rest or
            strong lasting pain should be checked by a healthcare professional
            before you exercise.
          </p>
        </div>

        {meta.allowBreathing && breathingActive ? (
          <div className="rounded-[22px] bg-white border border-[#050505]/10 p-5 text-center space-y-3 text-[#050505]">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#CFE6BF] border-2 border-[#050505] animate-aria-breathe">
              <Wind className="h-7 w-7 text-[#050505]" strokeWidth={2} />
            </div>
            <div className="text-[16px] font-bold">
              Gentle 2-minute breathing
            </div>
            <p className="text-[14px] text-[#404040]">
              Sit comfortably. Breathe in quietly for 4 counts, and out for 6.
            </p>
          </div>
        ) : null}

        <div className="rounded-[20px] bg-white/85 border border-[#B42343]/30 p-4 flex items-start gap-3">
          <PhoneCall
            className="mt-0.5 h-5 w-5 shrink-0 text-[#B42343]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <p className="text-[14px] font-bold leading-[21px] text-[#B42343]">
            If this feels severe or sudden, call your local emergency number.
          </p>
        </div>

        {savedNotice ? (
          <div
            role="status"
            className="rounded-[18px] bg-[#EDF4E8] px-4 py-3 text-[14px] font-bold text-[#050505] border border-[#CFE6BF] flex items-center gap-2"
          >
            <BookmarkCheck className="h-5 w-5 text-[#050505]" strokeWidth={2} />
            <span>Session saved. Come back whenever you&apos;re cleared.</span>
          </div>
        ) : null}
      </main>

      <footer className="space-y-2.5 pt-2">
        <Button
          variant="caution"
          size="lg"
          className="w-full"
          onClick={() => navigate('/')}
        >
          Got it
        </Button>

        {meta.allowBreathing && !breathingActive ? (
          <Button
            variant="outline"
            size="lg"
            className="w-full border-[#B42343]/30 text-[#B42343]"
            onClick={() => setBreathingActive(true)}
          >
            <Wind className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            <span>Try 2 minutes of gentle breathing</span>
          </Button>
        ) : null}

        <Button
          variant="outline"
          size="default"
          className="w-full border-[#050505]/15 bg-white text-[#050505]"
          onClick={() => setSavedNotice(true)}
        >
          Save my session and come back after medical clearance
        </Button>
      </footer>
    </div>
  );
}
