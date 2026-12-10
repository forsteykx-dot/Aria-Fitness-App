import { useNavigate } from 'react-router-dom';
import { Award, Bell, Calendar, CheckCircle2 } from 'lucide-react';
import { useSession } from '@/src/context/SessionContext';
import { StatCard } from '@/src/components/aria/StatCard';
import { SafetyCard } from '@/src/components/aria/SafetyCard';
import { Button } from '@/src/components/ui/button';
import { cn } from '@/src/lib/utils';

const MOOD_RATINGS = [
  { value: 1, label: 'Tired' },
  { value: 2, label: 'Heavy' },
  { value: 3, label: 'Okay' },
  { value: 4, label: 'Good' },
  { value: 5, label: 'Great' },
];

const CONFETTI_DOTS = [
  { left: '12%', delay: '0s', color: 'bg-[#C3F535]' },
  { left: '26%', delay: '0.2s', color: 'bg-[#050505]' },
  { left: '42%', delay: '0.1s', color: 'bg-[#CFE6BF]' },
  { left: '58%', delay: '0.35s', color: 'bg-[#C3F535]' },
  { left: '74%', delay: '0.15s', color: 'bg-[#404040]' },
  { left: '86%', delay: '0.25s', color: 'bg-[#C3F535]' },
];

export function CompletePage() {
  const navigate = useNavigate();
  const {
    adjustmentsCount,
    sessionMood,
    setSessionMood,
    reminderSet,
    setReminderSet,
  } = useSession();

  const shownAdjustments = adjustmentsCount > 0 ? adjustmentsCount : 2;

  return (
    <div className="relative flex flex-1 flex-col bg-[#F8F9F8] text-[#050505] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 overflow-hidden"
      >
        {CONFETTI_DOTS.map((dot, i) => (
          <span
            key={i}
            style={{ left: dot.left, animationDelay: dot.delay }}
            className={cn(
              'animate-aria-confetti absolute top-2 h-2.5 w-2.5 rounded-full opacity-0',
              dot.color
            )}
          />
        ))}
      </div>

      <main className="flex-1 px-5 pt-7 pb-4 space-y-4">
        <div className="rounded-[26px] bg-[#050505] p-5 text-center text-[#F8F9F8] shadow-lg space-y-2">
          <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#C3F535] px-3.5 py-1 text-[13px] font-extrabold text-[#050505]">
            <Award className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            <span>First session complete</span>
          </div>

          <h1 className="font-display text-[32px] font-extrabold leading-[40px]">
            You did it, Alex!
          </h1>
          <p className="text-[16px] text-[#CFE6BF]">
            You showed up, and that counts.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Time moving" value="15:12" accent="lime" />
          <StatCard label="Exercises" value="10 of 10" accent="pistachio" />
        </div>

        <div className="rounded-[20px] bg-white border border-[#050505]/10 px-4 py-3.5 flex items-center gap-3">
          <CheckCircle2
            className="h-6 w-6 shrink-0 text-[#050505] fill-[#C3F535]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <p className="text-[15px] font-bold text-[#050505]">
            You adjusted {shownAdjustments} {shownAdjustments === 1 ? 'move' : 'moves'} — that&apos;s smart training.
          </p>
        </div>

        <div className="rounded-[20px] bg-white border border-[#050505]/10 p-4">
          <div className="text-[15px] font-bold text-[#050505]">
            How do you feel now?
          </div>
          <div className="mt-3 grid grid-cols-5 gap-1.5">
            {MOOD_RATINGS.map((m) => {
              const selected = sessionMood === m.value;
              return (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setSessionMood(m.value)}
                  aria-pressed={selected}
                  className={cn(
                    'min-h-[52px] rounded-[16px] border px-1 py-2 text-center transition-all cursor-pointer',
                    selected
                      ? 'bg-[#050505] text-[#C3F535] border-[#050505]'
                      : 'bg-[#EDF4E8] text-[#050505] border-[#CFE6BF]'
                  )}
                >
                  <div className="text-[15px] font-extrabold tabular-nums">
                    {m.value}
                  </div>
                  <div className="text-[11px] font-semibold leading-tight">
                    {m.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <SafetyCard
          title="Recovery tip"
          body="Drink some water and take an easy walk. Mild muscle tiredness is normal. If you notice sharp pain, rest and speak to a professional."
        />

        <div className="rounded-[20px] bg-white border border-[#050505]/10 p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Calendar
              className="h-5 w-5 text-[#050505] shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
            <div>
              <div className="text-[13px] font-medium text-[#404040]">
                Suggested next step
              </div>
              <div className="text-[15px] font-bold text-[#050505]">
                Next session: Wed, 6:30 PM
              </div>
            </div>
          </div>
          {reminderSet ? (
            <span className="rounded-full bg-[#C3F535] px-2.5 py-1 text-[12px] font-bold text-[#050505]">
              Saved
            </span>
          ) : null}
        </div>
      </main>

      <footer className="border-t border-[#050505]/8 bg-[#F8F9F8] px-5 py-4 grid grid-cols-2 gap-2.5">
        <Button
          variant="soft"
          size="lg"
          onClick={() => setReminderSet(true)}
        >
          <Bell className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>{reminderSet ? 'Reminder set' : 'Set reminder'}</span>
        </Button>
        <Button
          variant="default"
          size="lg"
          onClick={() => navigate('/returning')}
        >
          Save and finish
        </Button>
      </footer>
    </div>
  );
}
