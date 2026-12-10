import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Layers, X, Check } from 'lucide-react';
import { REVIEW_SCREENS } from '@/src/data/workout';
import { useSession } from '@/src/context/SessionContext';
import { cn } from '@/src/lib/utils';

interface PhoneShellProps {
  children: React.ReactNode;
}

export function PhoneShell({ children }: PhoneShellProps) {
  const [reviewOpen, setReviewOpen] = useState(false);
  const { activeSheet, redFlagVariant, jumpToReviewScreen } = useSession();
  const location = useLocation();

  const getCurrentScreenId = (): string => {
    const p = location.pathname;
    if (p === '/login') return '00';
    if (p === '/') return '01';
    if (p.startsWith('/assessment/')) {
      const step = Number(p.split('/')[2] ?? 1);
      return String(step + 1).padStart(2, '0');
    }
    if (p === '/readiness') return '10';
    if (p === '/workout/intro') return '11';
    if (p === '/workout/live') {
      if (activeSheet === 'paused') return '14';
      if (activeSheet === 'modify') return '15';
      if (activeSheet === 'too-hard') return '16';
      if (activeSheet === 'too-easy') return '17';
      if (activeSheet === 'break') return '18';
      if (activeSheet === 'pain') return '19';
      return '12';
    }
    if (p === '/workout/rest') return '13';
    if (p.startsWith('/safety/')) {
      const v = p.split('/')[2] || redFlagVariant;
      return `20${v.toLowerCase()}`;
    }
    if (p === '/workout/cooldown') return '21';
    if (p === '/complete') return '22';
    if (p === '/returning') return '23';
    return '01';
  };

  const activeId = getCurrentScreenId();
  const groups = Array.from(new Set(REVIEW_SCREENS.map((s) => s.group)));

  return (
    <div className="min-h-screen w-full bg-[#EBEEE8] flex flex-col items-center justify-start sm:justify-center sm:py-8 sm:px-6 relative">
      {/* Subtle Review mode button outside the phone frame */}
      <div className="fixed right-4 top-4 z-50">
        <button
          type="button"
          onClick={() => setReviewOpen((o) => !o)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#050505] px-4 py-2 text-[14px] font-bold text-[#F8F9F8] shadow-lg hover:bg-[#1E1E1E] transition-colors cursor-pointer"
        >
          <Layers className="h-4 w-4 text-[#C3F535]" strokeWidth={2} aria-hidden="true" />
          <span>Review mode</span>
          <span className="rounded-full bg-[#C3F535] px-2 py-0.5 text-[12px] font-extrabold text-[#050505] tabular-nums">
            {activeId.toUpperCase()}
          </span>
        </button>
      </div>

      {/* iPhone 17 Outer Frame (402px exact inner screen width + 10px bezel) */}
      <div className="w-full max-w-[402px] sm:max-w-none sm:w-[422px] sm:p-[10px] sm:rounded-[54px] sm:bg-[#050505] sm:shadow-[0_30px_80px_rgba(5,5,5,0.28)] sm:ring-1 sm:ring-white/15">
        <div
          className={cn(
            'relative w-full sm:w-[402px] min-h-[100dvh] sm:min-h-[874px] sm:rounded-[44px] overflow-hidden bg-[#F8F9F8] flex flex-col',
            location.pathname === '/' || location.pathname === '/login'
              ? 'sm:h-[874px]'
              : 'sm:h-auto'
          )}
        >
          {/* iPhone 17 Dynamic Island & Status Bar */}
          <div
            aria-hidden="true"
            className={cn(
              'hidden sm:flex items-center justify-between px-7 pt-3 pb-2 shrink-0 select-none',
              location.pathname === '/workout/live' ||
                location.pathname === '/workout/intro'
                ? 'bg-[#050505] text-[#F8F9F8]'
                : location.pathname === '/workout/cooldown'
                  ? 'bg-[#EDF4E8] text-[#050505]'
                  : location.pathname.startsWith('/safety/')
                    ? 'bg-[#FDECEF] text-[#050505]'
                    : 'bg-[#F8F9F8] text-[#050505]'
            )}
          >
            <span className="text-[14px] font-bold tracking-tight tabular-nums w-12">
              9:41
            </span>

            {/* Dynamic Island Pill */}
            <div className="relative flex h-[30px] w-[116px] items-center justify-end rounded-full bg-[#050505] px-2.5 ring-1 ring-white/15 shadow-inner">
              <span className="h-3 w-3 rounded-full bg-[#151B26] ring-1 ring-white/10" />
            </div>

            {/* Signal, Wi-Fi, Battery */}
            <div className="flex items-center justify-end gap-1.5 w-12">
              <div className="flex items-end gap-[1.5px] h-2.5">
                <span className="w-[2.5px] h-1 rounded-[1px] bg-current" />
                <span className="w-[2.5px] h-1.5 rounded-[1px] bg-current" />
                <span className="w-[2.5px] h-2 rounded-[1px] bg-current" />
                <span className="w-[2.5px] h-2.5 rounded-[1px] bg-current" />
              </div>
              <div className="relative h-[11px] w-[20px] rounded-[3px] border border-current p-[1.5px] flex items-center">
                <div className="h-full w-full rounded-[1px] bg-current" />
                <span className="absolute -right-[3px] h-1.5 w-[1.5px] rounded-r-full bg-current" />
              </div>
            </div>
          </div>

          {children}
        </div>
      </div>

      {/* Review Mode Drawer */}
      {reviewOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Review mode screen navigator"
        >
          <button
            type="button"
            aria-label="Close review mode"
            onClick={() => setReviewOpen(false)}
            className="fixed inset-0 bg-[#050505]/45 backdrop-blur-[2px] cursor-default"
          />
          <aside className="relative z-10 h-full w-full max-w-[360px] bg-[#F8F9F8] text-[#050505] shadow-2xl border-l border-[#050505]/10 flex flex-col">
            <div className="flex items-center justify-between border-b border-[#050505]/10 px-5 py-4 bg-white">
              <div>
                <h2 className="font-display text-[18px] font-bold leading-tight">
                  Review mode
                </h2>
                <p className="text-[13px] text-[#404040]">
                  Jump to any screen or state (25 frames)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReviewOpen(false)}
                aria-label="Close review mode"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full hover:bg-[#050505]/8 cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={2} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
              {groups.map((group) => (
                <div key={group}>
                  <h3 className="px-2 mb-2 text-[13px] font-bold text-[#404040]">
                    {group}
                  </h3>
                  <div className="space-y-1.5">
                    {REVIEW_SCREENS.filter((s) => s.group === group).map(
                      (screen) => {
                        const isActive = screen.id === activeId;
                        return (
                          <button
                            key={screen.id}
                            type="button"
                            onClick={() => {
                              jumpToReviewScreen(screen.id);
                              setReviewOpen(false);
                            }}
                            className={cn(
                              'w-full min-h-[48px] rounded-[18px] px-3 py-2.5 text-left transition-colors flex items-start justify-between gap-2 cursor-pointer border',
                              isActive
                                ? 'bg-[#050505] text-[#F8F9F8] border-[#050505]'
                                : 'bg-white text-[#050505] border-[#050505]/10 hover:border-[#050505]/30'
                            )}
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <span
                                className={cn(
                                  'mt-0.5 inline-flex h-6 min-w-[32px] items-center justify-center rounded-full px-1.5 text-[12px] font-bold tabular-nums shrink-0',
                                  isActive
                                    ? 'bg-[#C3F535] text-[#050505]'
                                    : 'bg-[#CFE6BF] text-[#050505]'
                                )}
                              >
                                {screen.number}
                              </span>
                              <div className="min-w-0">
                                <div className="text-[14px] font-bold leading-snug">
                                  {screen.title}
                                </div>
                                <div
                                  className={cn(
                                    'text-[12px] leading-snug mt-0.5',
                                    isActive ? 'text-[#CFE6BF]' : 'text-[#404040]'
                                  )}
                                >
                                  {screen.description}
                                </div>
                              </div>
                            </div>
                            {isActive ? (
                              <Check className="h-4 w-4 mt-1 shrink-0 text-[#C3F535]" strokeWidth={2.5} />
                            ) : null}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
