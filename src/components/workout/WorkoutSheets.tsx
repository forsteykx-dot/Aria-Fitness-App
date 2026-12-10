import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowDownCircle,
  ArrowRight,
  ArrowUpCircle,
  Coffee,
  HeartPulse,
  Pause,
  Play,
  ShieldAlert,
} from 'lucide-react';
import { AVATAR_IMAGES, BODY_AREAS } from '@/src/data/workout';
import { useSession } from '@/src/context/SessionContext';
import { BottomSheet } from '@/src/components/aria/BottomSheet';
import { SpeechBubble } from '@/src/components/aria/SpeechBubble';
import { ChipGroup } from '@/src/components/aria/ChipGroup';
import { PainSlider } from '@/src/components/aria/PainSlider';
import { SafetyCard } from '@/src/components/aria/SafetyCard';
import { Button } from '@/src/components/ui/button';
import { Switch } from '@/src/components/ui/switch';
import { cn } from '@/src/lib/utils';

export function WorkoutSheets() {
  const navigate = useNavigate();
  const {
    activeSheet,
    setActiveSheet,
    currentExercise,
    applyDifficultyOverride,
    skipCurrentExercise,
    triggerRedFlag,
  } = useSession();

  const [keepForNext, setKeepForNext] = useState(true);
  const [painAreas, setPainAreas] = useState<string[]>(['Knees']);
  const [painScore, setPainScore] = useState(4);
  const [sharpPain, setSharpPain] = useState(false);
  const [breakBreathText, setBreakBreathText] = useState('Breathe in gently...');
  const [selectedSwapOption, setSelectedSwapOption] = useState<'easier' | 'current'>('easier');
  const [selectedLevelOption, setSelectedLevelOption] = useState<'harder' | 'current'>('harder');

  useEffect(() => {
    if (activeSheet !== 'break') return;
    let inhale = true;
    const id = window.setInterval(() => {
      inhale = !inhale;
      setBreakBreathText(inhale ? 'Breathe in gently...' : 'Slowly breathe out...');
    }, 5000);
    return () => window.clearInterval(id);
  }, [activeSheet]);

  const closeSheet = () => setActiveSheet(null);

  const demoSrc =
    AVATAR_IMAGES[
      currentExercise.demoSlot === 'idle' ? 'demo-1' : currentExercise.demoSlot
    ];

  return (
    <>
      {/* 14. Paused Overlay */}
      <BottomSheet
        open={activeSheet === 'paused'}
        onClose={closeSheet}
        title="Paused. Take your time."
        subtitle="Your timer is held safely."
      >
        <div className="space-y-4">
          <SpeechBubble
            message="No rush at all, Alex. Grab a sip of water or catch your breath."
          />

          <div className="space-y-2.5 pt-1">
            <Button
              variant="default"
              size="lg"
              className="w-full"
              onClick={closeSheet}
            >
              <Play className="h-5 w-5 text-[#C3F535]" strokeWidth={2.2} aria-hidden="true" />
              Resume session
            </Button>

            <Button
              variant="soft"
              size="lg"
              className="w-full"
              onClick={() => setActiveSheet('break')}
            >
              <Coffee className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              I need a break
            </Button>

            <Button
              variant="cautionSoft"
              size="default"
              className="w-full"
              onClick={() => {
                closeSheet();
                navigate('/complete');
              }}
            >
              End session
            </Button>
          </div>
        </div>
      </BottomSheet>

      {/* 15. Modify Sheet */}
      <BottomSheet
        open={activeSheet === 'modify'}
        onClose={closeSheet}
        title="Adjust this move"
        subtitle="Pick how this feels right now."
      >
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => setActiveSheet('too-hard')}
            className="w-full min-h-[64px] rounded-[20px] bg-[#EDF4E8] border border-[#CFE6BF] px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:border-[#050505] cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <ArrowDownCircle className="h-6 w-6 text-[#050505] shrink-0" strokeWidth={2} aria-hidden="true" />
              <div>
                <div className="text-[16px] font-bold text-[#050505]">Too hard</div>
                <div className="text-[14px] text-[#404040]">
                  Swap to a gentler pace or lower range
                </div>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-[#050505]" strokeWidth={2} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setActiveSheet('too-easy')}
            className="w-full min-h-[64px] rounded-[20px] bg-[#F8F9F8] border border-[#050505]/12 px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:border-[#050505] cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <ArrowUpCircle className="h-6 w-6 text-[#050505] shrink-0" strokeWidth={2} aria-hidden="true" />
              <div>
                <div className="text-[16px] font-bold text-[#050505]">Too easy</div>
                <div className="text-[14px] text-[#404040]">
                  Add a bit more tempo or reps
                </div>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-[#050505]" strokeWidth={2} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setActiveSheet('pain')}
            className="w-full min-h-[64px] rounded-[20px] bg-[#FDECEF] border border-[#B42343]/25 px-4 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-6 w-6 text-[#B42343] shrink-0" strokeWidth={2} aria-hidden="true" />
              <div>
                <div className="text-[16px] font-bold text-[#B42343]">
                  Something hurts
                </div>
                <div className="text-[14px] text-[#B42343]/85">
                  Stop right away and tell Aria what you feel
                </div>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-[#B42343]" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </BottomSheet>

      {/* 16. Too hard (scale back — Reference Swap sheet layout!) */}
      <BottomSheet
        open={activeSheet === 'too-hard'}
        onClose={closeSheet}
        title={`Swap ${currentExercise.name}`}
        subtitle="No problem, let's scale it back to a gentler option."
      >
        <div className="space-y-3">
          {/* Option 1: Gentler variation */}
          <button
            type="button"
            onClick={() => setSelectedSwapOption('easier')}
            className={cn(
              'w-full rounded-[20px] p-3.5 text-left border flex items-center gap-3 cursor-pointer transition-all',
              selectedSwapOption === 'easier'
                ? 'border-2 border-[#050505] bg-[#EDF4E8]'
                : 'border-[#050505]/12 bg-white'
            )}
          >
            <img
              src={demoSrc}
              alt={currentExercise.easierVariation.name}
              referrerPolicy="no-referrer"
              className="h-14 w-14 rounded-[14px] object-cover object-top shrink-0 border border-[#050505]/10"
            />
            <div className="min-w-0 flex-1">
              <div className="text-[15px] font-bold text-[#050505]">
                {currentExercise.easierVariation.name}
              </div>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-[#C3F535] px-2.5 py-0.5 text-[12px] font-bold text-[#050505]">
                  {currentExercise.easierVariation.prescription}
                </span>
                <span className="rounded-full bg-white border border-[#050505]/10 px-2.5 py-0.5 text-[12px] font-medium text-[#404040]">
                  Gentler
                </span>
              </div>
              <p className="mt-1 text-[13px] text-[#404040]">
                {currentExercise.easierVariation.detail}
              </p>
            </div>
            <span
              aria-hidden="true"
              className={cn(
                'h-6 w-6 rounded-full shrink-0',
                selectedSwapOption === 'easier'
                  ? 'border-[6px] border-[#050505] bg-[#C3F535]'
                  : 'border-2 border-[#404040]/35'
              )}
            />
          </button>

          {/* Option 2: Keep current */}
          <button
            type="button"
            onClick={() => setSelectedSwapOption('current')}
            className={cn(
              'w-full rounded-[20px] p-3.5 text-left border flex items-center gap-3 cursor-pointer transition-all',
              selectedSwapOption === 'current'
                ? 'border-2 border-[#050505] bg-[#EDF4E8]'
                : 'border-[#050505]/12 bg-white'
            )}
          >
            <img
              src={demoSrc}
              alt={currentExercise.name}
              referrerPolicy="no-referrer"
              className="h-14 w-14 rounded-[14px] object-cover object-top shrink-0 border border-[#050505]/10"
            />
            <div className="min-w-0 flex-1">
              <div className="text-[15px] font-bold text-[#050505]">
                {currentExercise.name} (original)
              </div>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-[#EEF1EC] px-2.5 py-0.5 text-[12px] font-bold text-[#050505]">
                  {currentExercise.displayDuration}
                </span>
              </div>
            </div>
            <span
              aria-hidden="true"
              className={cn(
                'h-6 w-6 rounded-full shrink-0',
                selectedSwapOption === 'current'
                  ? 'border-[6px] border-[#050505] bg-[#C3F535]'
                  : 'border-2 border-[#404040]/35'
              )}
            />
          </button>

          <label className="flex min-h-[48px] items-center justify-between gap-3 rounded-[18px] bg-[#F8F9F8] border border-[#050505]/10 px-4 py-2.5 cursor-pointer">
            <span className="text-[14px] font-bold text-[#050505]">
              Keep this for the next moves
            </span>
            <Switch checked={keepForNext} onCheckedChange={setKeepForNext} />
          </label>

          <div className="space-y-2 pt-1">
            <Button
              variant="default"
              size="lg"
              className="w-full"
              onClick={() => {
                if (selectedSwapOption === 'easier') {
                  applyDifficultyOverride(currentExercise.id, 'easier', keepForNext);
                } else {
                  closeSheet();
                }
              }}
            >
              Swap
            </Button>
            <Button
              variant="soft"
              size="default"
              className="w-full"
              onClick={closeSheet}
            >
              Cancel
            </Button>
          </div>
        </div>
      </BottomSheet>

      {/* 17. Too easy (level up — Reference Swap sheet layout!) */}
      <BottomSheet
        open={activeSheet === 'too-easy'}
        onClose={closeSheet}
        title={`Level up ${currentExercise.name}`}
        subtitle="Nice! Let's level up with steady, controlled form."
      >
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setSelectedLevelOption('harder')}
            className={cn(
              'w-full rounded-[20px] p-3.5 text-left border flex items-center gap-3 cursor-pointer transition-all',
              selectedLevelOption === 'harder'
                ? 'border-2 border-[#050505] bg-[#EDF4E8]'
                : 'border-[#050505]/12 bg-white'
            )}
          >
            <img
              src={demoSrc}
              alt={currentExercise.harderVariation.name}
              referrerPolicy="no-referrer"
              className="h-14 w-14 rounded-[14px] object-cover object-top shrink-0 border border-[#050505]/10"
            />
            <div className="min-w-0 flex-1">
              <div className="text-[15px] font-bold text-[#050505]">
                {currentExercise.harderVariation.name}
              </div>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-[#C3F535] px-2.5 py-0.5 text-[12px] font-bold text-[#050505]">
                  {currentExercise.harderVariation.prescription}
                </span>
                <span className="rounded-full bg-white border border-[#050505]/10 px-2.5 py-0.5 text-[12px] font-medium text-[#404040]">
                  Step up
                </span>
              </div>
              <p className="mt-1 text-[13px] text-[#404040]">
                {currentExercise.harderVariation.detail}
              </p>
            </div>
            <span
              aria-hidden="true"
              className={cn(
                'h-6 w-6 rounded-full shrink-0',
                selectedLevelOption === 'harder'
                  ? 'border-[6px] border-[#050505] bg-[#C3F535]'
                  : 'border-2 border-[#404040]/35'
              )}
            />
          </button>

          <button
            type="button"
            onClick={() => setSelectedLevelOption('current')}
            className={cn(
              'w-full rounded-[20px] p-3.5 text-left border flex items-center gap-3 cursor-pointer transition-all',
              selectedLevelOption === 'current'
                ? 'border-2 border-[#050505] bg-[#EDF4E8]'
                : 'border-[#050505]/12 bg-white'
            )}
          >
            <img
              src={demoSrc}
              alt={currentExercise.name}
              referrerPolicy="no-referrer"
              className="h-14 w-14 rounded-[14px] object-cover object-top shrink-0 border border-[#050505]/10"
            />
            <div className="min-w-0 flex-1">
              <div className="text-[15px] font-bold text-[#050505]">
                {currentExercise.name} (original)
              </div>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-[#EEF1EC] px-2.5 py-0.5 text-[12px] font-bold text-[#050505]">
                  {currentExercise.displayDuration}
                </span>
              </div>
            </div>
            <span
              aria-hidden="true"
              className={cn(
                'h-6 w-6 rounded-full shrink-0',
                selectedLevelOption === 'current'
                  ? 'border-[6px] border-[#050505] bg-[#C3F535]'
                  : 'border-2 border-[#404040]/35'
              )}
            />
          </button>

          <label className="flex min-h-[48px] items-center justify-between gap-3 rounded-[18px] bg-[#F8F9F8] border border-[#050505]/10 px-4 py-2.5 cursor-pointer">
            <span className="text-[14px] font-bold text-[#050505]">
              Keep this for the next moves
            </span>
            <Switch checked={keepForNext} onCheckedChange={setKeepForNext} />
          </label>

          <div className="space-y-2 pt-1">
            <Button
              variant="default"
              size="lg"
              className="w-full"
              onClick={() => {
                if (selectedLevelOption === 'harder') {
                  applyDifficultyOverride(currentExercise.id, 'harder', keepForNext);
                } else {
                  closeSheet();
                }
              }}
            >
              Swap
            </Button>
            <Button
              variant="soft"
              size="default"
              className="w-full"
              onClick={closeSheet}
            >
              Cancel
            </Button>
          </div>
        </div>
      </BottomSheet>

      {/* 18. Needs a break */}
      <BottomSheet
        open={activeSheet === 'break'}
        onClose={closeSheet}
        title="Take a calm breather"
        subtitle="Resume when you're ready — no countdown pressure."
      >
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="relative my-2 flex h-36 w-36 items-center justify-center">
            <div
              aria-hidden="true"
              className="animate-aria-breathe absolute inset-0 rounded-full bg-[#CFE6BF] border-[3px] border-[#050505]"
            />
            <div className="relative z-10 px-3 text-[15px] font-bold text-[#050505]">
              {breakBreathText}
            </div>
          </div>

          <div className="text-[14px] text-[#404040]">
            60 s calm breathing · Sip water if you have some nearby
          </div>

          <div className="w-full space-y-2.5 pt-1">
            <Button
              variant="lime"
              size="lg"
              className="w-full"
              onClick={closeSheet}
            >
              <Play className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              Resume
            </Button>

            <Button
              variant="default"
              size="lg"
              className="w-full"
              onClick={() =>
                applyDifficultyOverride(currentExercise.id, 'easier', true)
              }
            >
              Switch to gentler plan
            </Button>

            <Button
              variant="soft"
              size="default"
              className="w-full"
              onClick={() => {
                closeSheet();
                navigate('/complete');
              }}
            >
              End and save
            </Button>
          </div>
        </div>
      </BottomSheet>

      {/* 19. Pain flow */}
      <BottomSheet
        open={activeSheet === 'pain'}
        onClose={closeSheet}
        title="Session paused — check in"
        subtitle="Pain is a signal to stop, not push through."
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2 rounded-[16px] bg-[#050505] px-3.5 py-2.5 text-[14px] font-semibold text-[#F8F9F8]">
            <Pause className="h-4 w-4 text-[#C3F535]" strokeWidth={2} aria-hidden="true" />
            <span>Timer stopped immediately.</span>
          </div>

          {/* Immediate red flag check */}
          <button
            type="button"
            onClick={() => triggerRedFlag('A')}
            className="w-full min-h-[52px] rounded-[20px] bg-[#FDECEF] border border-[#B42343]/30 px-4 py-3 text-left flex items-center gap-3 cursor-pointer"
          >
            <HeartPulse className="h-5 w-5 text-[#B42343] shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="text-[14px] font-bold text-[#B42343]">
              Chest pain, dizziness, or trouble breathing
            </span>
          </button>

          <div>
            <div className="mb-2 text-[15px] font-bold text-[#050505]">
              1. Where do you feel it?
            </div>
            <ChipGroup
              options={BODY_AREAS}
              selected={painAreas}
              onChange={setPainAreas}
              multi={true}
            />
          </div>

          <div>
            <div className="mb-2 text-[15px] font-bold text-[#050505]">
              2. How strong is it?
            </div>
            <PainSlider value={painScore} onChange={setPainScore} />

            <label className="mt-2.5 flex min-h-[48px] items-center justify-between gap-3 rounded-[18px] bg-[#F8F9F8] border border-[#050505]/10 px-4 py-2 cursor-pointer">
              <span className="text-[14px] font-bold text-[#050505]">
                Did it come on sharp or sudden?
              </span>
              <Switch checked={sharpPain} onCheckedChange={setSharpPain} />
            </label>
          </div>

          {painScore >= 7 || sharpPain ? (
            <div className="space-y-3">
              <SafetyCard
                variant="caution"
                title="Let's stop exercising for today"
                body="Strong or sudden pain needs rest, not another rep. Let's review a calm safety next step."
              />
              <Button
                variant="caution"
                size="lg"
                className="w-full"
                onClick={() => triggerRedFlag('B')}
              >
                <ShieldAlert className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                See safety guidance
              </Button>
            </div>
          ) : painScore >= 4 ? (
            <div className="space-y-2.5">
              <SafetyCard
                title="Let's stop this move"
                body={`Moderate ${painAreas[0]?.toLowerCase() || 'joint'} discomfort means this move isn't right for today. We can switch to something gentle or end here.`}
              />
              <Button
                variant="default"
                size="lg"
                className="w-full"
                onClick={() =>
                  applyDifficultyOverride(currentExercise.id, 'easier', true)
                }
              >
                Try gentler alternative
              </Button>
              <Button
                variant="soft"
                size="lg"
                className="w-full"
                onClick={() => {
                  closeSheet();
                  navigate('/complete');
                }}
              >
                End session safely
              </Button>
            </div>
          ) : painScore >= 1 ? (
            <div className="space-y-2.5">
              <p className="text-[14px] text-[#404040]">
                Let&apos;s keep your {painAreas[0]?.toLowerCase() || 'body'} comfortable. Want to swap this move or skip it?
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="default"
                  size="lg"
                  onClick={() =>
                    applyDifficultyOverride(currentExercise.id, 'easier', false)
                  }
                >
                  Swap move
                </Button>
                <Button
                  variant="soft"
                  size="lg"
                  onClick={skipCurrentExercise}
                >
                  Skip move
                </Button>
              </div>
            </div>
          ) : (
            <Button
              variant="default"
              size="lg"
              className="w-full"
              onClick={closeSheet}
            >
              No pain — resume session
            </Button>
          )}
        </div>
      </BottomSheet>
    </>
  );
}
