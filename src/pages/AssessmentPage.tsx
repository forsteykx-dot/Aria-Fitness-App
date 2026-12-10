import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Minus, Plus } from 'lucide-react';
import { BODY_AREAS, MEDICAL_CHIPS } from '@/src/data/workout';
import { useSession } from '@/src/context/SessionContext';
import {
  EquipmentOption,
  FitnessLevel,
  MainGoal,
  SafetyAnswer,
  TimeAvailable,
  WeeklyExercise,
} from '@/src/types/session';
import { SpeechBubble } from '@/src/components/aria/SpeechBubble';
import { OptionCard } from '@/src/components/aria/OptionCard';
import { ChipGroup } from '@/src/components/aria/ChipGroup';
import { SegmentedControl } from '@/src/components/aria/SegmentedControl';
import { PainSlider } from '@/src/components/aria/PainSlider';
import { SafetyCard } from '@/src/components/aria/SafetyCard';
import { Button } from '@/src/components/ui/button';
import { cn } from '@/src/lib/utils';

const TOTAL_QUESTIONS = 8;

const FITNESS_OPTIONS: { value: FitnessLevel; desc: string }[] = [
  { value: 'Just starting', desc: 'New to regular workouts or returning after a long break' },
  { value: 'Some experience', desc: 'I move a bit most weeks and know basic forms' },
  { value: 'Fairly active', desc: 'I exercise regularly and feel comfortable pacing myself' },
];

const GOAL_OPTIONS: MainGoal[] = [
  'More energy',
  'Build strength',
  'Move more easily',
  'Build a habit',
  'Feel less stressed',
];

const WEEKLY_OPTIONS: WeeklyExercise[] = ['0', '1-2', '3-4', '5+'];
const TIME_OPTIONS: TimeAvailable[] = ['10', '15', '20', '30'];
const EQUIPMENT_OPTIONS: { value: EquipmentOption; label: string; desc: string }[] = [
  { value: 'None', label: 'None (default)', desc: 'Just comfortable clothes and a small space' },
  { value: 'Mat', label: 'Mat', desc: 'Yoga or exercise mat for floor comfort' },
  { value: 'Resistance bands', label: 'Resistance bands', desc: 'Saved for future sessions' },
  { value: 'Dumbbells', label: 'Dumbbells', desc: 'Saved for future sessions' },
];

export function AssessmentPage() {
  const { step: stepParam } = useParams();
  const navigate = useNavigate();
  const step = Math.min(TOTAL_QUESTIONS, Math.max(1, Number(stepParam) || 1));

  const { assessment, updateAssessment, triggerRedFlag } = useSession();

  const handleBack = () => {
    if (step <= 1) {
      navigate('/');
    } else {
      navigate(`/assessment/${step - 1}`);
    }
  };

  const handleNext = () => {
    if (step === 4 && assessment.injuryAnswer === 'Yes' && assessment.injuryPainScore >= 7) {
      triggerRedFlag('C');
      return;
    }
    if (
      step === 5 &&
      assessment.medicalAnswer === 'Yes' &&
      (assessment.medicalConditions.includes('Recent surgery') ||
        assessment.medicalConditions.includes('Pregnancy without clearance'))
    ) {
      triggerRedFlag('C');
      return;
    }

    if (step >= TOTAL_QUESTIONS) {
      navigate('/readiness');
    } else {
      navigate(`/assessment/${step + 1}`);
    }
  };

  const selectSafetyInjury = (ans: SafetyAnswer) => {
    updateAssessment('injuryAnswer', ans);
    if (ans === 'None' || ans === 'Prefer not to say') {
      updateAssessment('injuryAreas', []);
      updateAssessment('injuryPainScore', 0);
    }
  };

  const selectSafetyMedical = (ans: SafetyAnswer) => {
    updateAssessment('medicalAnswer', ans);
    if (ans === 'None' || ans === 'Prefer not to say') {
      updateAssessment('medicalConditions', []);
    }
  };

  return (
    <div className="flex flex-1 flex-col bg-[#F8F9F8] text-[#050505]">
      <header className="px-5 pt-5 pb-3">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full px-2 -ml-2 text-[15px] font-bold text-[#050505] hover:bg-[#050505]/6 cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            <span>Back</span>
          </button>

          <span className="rounded-full bg-[#CFE6BF] px-3 py-1 text-[13px] font-bold text-[#050505] tabular-nums">
            Question {step} of {TOTAL_QUESTIONS}
          </span>
        </div>

        {/* Segmented progress bar in Electric Lime / Ink Black / Pale Pistachio */}
        <div
          className="mt-3 grid grid-cols-8 gap-1.5"
          role="progressbar"
          aria-valuenow={step}
          aria-valuemin={1}
          aria-valuemax={TOTAL_QUESTIONS}
          aria-label={`Question ${step} of ${TOTAL_QUESTIONS}`}
        >
          {Array.from({ length: TOTAL_QUESTIONS }).map((_, idx) => (
            <div
              key={idx}
              className={cn(
                'h-2 rounded-full transition-colors duration-200',
                idx < step ? 'bg-[#050505]' : 'bg-[#CFE6BF]'
              )}
            />
          ))}
        </div>
      </header>

      <main className="flex-1 px-5 py-3 space-y-5">
        {step === 1 ? (
          <>
            <SpeechBubble
              message="First, how old are you, Alex?"
              helper="This helps me choose joint-friendly pacing."
            />

            <div className="rounded-[24px] bg-white border border-[#050505]/10 p-6 shadow-[0_4px_16px_rgba(5,5,5,0.04)] flex flex-col items-center">
              <div className="text-[14px] font-bold text-[#404040]">
                Your age (years)
              </div>

              <div className="mt-4 flex items-center justify-center gap-5">
                <button
                  type="button"
                  aria-label="Decrease age"
                  onClick={() =>
                    updateAssessment('age', Math.max(16, assessment.age - 1))
                  }
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EDF4E8] border border-[#050505]/15 text-[#050505] hover:bg-[#CFE6BF] active:scale-95 cursor-pointer"
                >
                  <Minus className="h-6 w-6" strokeWidth={2.2} />
                </button>

                <div className="min-w-[96px] text-center font-display text-[56px] font-extrabold leading-none text-[#050505] tabular-nums">
                  {assessment.age}
                </div>

                <button
                  type="button"
                  aria-label="Increase age"
                  onClick={() =>
                    updateAssessment('age', Math.min(95, assessment.age + 1))
                  }
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C3F535] border border-[#050505]/15 text-[#050505] hover:bg-[#CEF855] active:scale-95 cursor-pointer"
                >
                  <Plus className="h-6 w-6" strokeWidth={2.2} />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {[24, 32, 45, 58, 68].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => updateAssessment('age', preset)}
                    className={cn(
                      'min-h-[44px] rounded-full px-3.5 text-[14px] font-bold border cursor-pointer',
                      assessment.age === preset
                        ? 'bg-[#050505] text-[#C3F535] border-[#050505]'
                        : 'bg-[#F8F9F8] text-[#404040] border-[#050505]/12'
                    )}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : null}

        {step === 2 ? (
          <>
            <SpeechBubble
              message="How familiar does movement feel right now?"
              helper="There's no wrong starting point — I'll match the pace to you."
            />
            <div className="space-y-2.5">
              {FITNESS_OPTIONS.map((opt) => (
                <OptionCard
                  key={opt.value}
                  title={opt.value}
                  description={opt.desc}
                  selected={assessment.fitnessLevel === opt.value}
                  onClick={() => updateAssessment('fitnessLevel', opt.value)}
                />
              ))}
            </div>
          </>
        ) : null}

        {step === 3 ? (
          <>
            <SpeechBubble
              message="What matters most to you right now, Alex?"
              helper="I'll tailor your encouragement and pacing around this."
            />
            <div className="space-y-2.5">
              {GOAL_OPTIONS.map((goal) => (
                <OptionCard
                  key={goal}
                  title={goal}
                  selected={assessment.goal === goal}
                  onClick={() => updateAssessment('goal', goal)}
                />
              ))}
            </div>
          </>
        ) : null}

        {step === 4 ? (
          <>
            <SpeechBubble
              message="Do you have any current injuries or pain?"
              helper={
                assessment.injuryAnswer === 'Prefer not to say'
                  ? "No problem, I'll keep things gentle."
                  : 'We always avoid moves that irritate painful areas.'
              }
            />
            <div className="space-y-2.5">
              {(['None', 'Yes', 'Prefer not to say'] as SafetyAnswer[]).map(
                (ans) => (
                  <OptionCard
                    key={ans}
                    title={ans}
                    selected={assessment.injuryAnswer === ans}
                    onClick={() => selectSafetyInjury(ans)}
                  />
                )
              )}
            </div>

            {assessment.injuryAnswer === 'Yes' ? (
              <div className="space-y-4 pt-1">
                <div>
                  <div className="mb-2 text-[15px] font-bold text-[#050505]">
                    Where does it feel sore or tender?
                  </div>
                  <ChipGroup
                    options={BODY_AREAS}
                    selected={assessment.injuryAreas}
                    onChange={(areas) => updateAssessment('injuryAreas', areas)}
                  />
                </div>

                <div>
                  <div className="mb-2 text-[15px] font-bold text-[#050505]">
                    Current pain level (0–10)
                  </div>
                  <PainSlider
                    value={assessment.injuryPainScore}
                    onChange={(val) => updateAssessment('injuryPainScore', val)}
                  />
                  {assessment.injuryPainScore >= 7 ? (
                    <div className="mt-3">
                      <SafetyCard
                        variant="caution"
                        title="Pause before starting"
                        body="Pain at 7 or above is best checked by a healthcare professional first. Tap Continue to see your safe next steps."
                      />
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}
          </>
        ) : null}

        {step === 5 ? (
          <>
            <SpeechBubble
              message="Any medical conditions or medication that affects exercise?"
              helper={
                assessment.medicalAnswer === 'Prefer not to say'
                  ? "No problem, I'll keep things gentle."
                  : "I can't give medical advice, but this helps me keep your session safe."
              }
            />
            <div className="space-y-2.5">
              {(['None', 'Yes', 'Prefer not to say'] as SafetyAnswer[]).map(
                (ans) => (
                  <OptionCard
                    key={ans}
                    title={ans}
                    selected={assessment.medicalAnswer === ans}
                    onClick={() => selectSafetyMedical(ans)}
                  />
                )
              )}
            </div>

            {assessment.medicalAnswer === 'Yes' ? (
              <div className="space-y-4 pt-1">
                <div>
                  <div className="mb-2 text-[15px] font-bold text-[#050505]">
                    Select any that apply
                  </div>
                  <ChipGroup
                    options={MEDICAL_CHIPS}
                    selected={assessment.medicalConditions}
                    onChange={(conds) =>
                      updateAssessment('medicalConditions', conds)
                    }
                  />
                </div>

                {(assessment.medicalConditions.includes('Recent surgery') ||
                  assessment.medicalConditions.includes(
                    'Pregnancy without clearance'
                  )) ? (
                  <SafetyCard
                    variant="caution"
                    title="Medical clearance recommended"
                    body="Recent surgery or pregnancy without clearance needs a quick go-ahead from your doctor or midwife before exercising."
                  />
                ) : null}

                <div>
                  <label
                    htmlFor="medical-note"
                    className="mb-1.5 block text-[14px] font-bold text-[#404040]"
                  >
                    Optional note for Aria
                  </label>
                  <input
                    id="medical-note"
                    type="text"
                    value={assessment.medicalNote}
                    onChange={(e) =>
                      updateAssessment('medicalNote', e.target.value)
                    }
                    placeholder="e.g. taking blood pressure meds"
                    className="w-full min-h-[48px] rounded-[16px] border border-[#050505]/15 bg-white px-4 text-[16px] text-[#050505] placeholder:text-[#404040]/60"
                  />
                </div>
              </div>
            ) : null}
          </>
        ) : null}

        {step === 6 ? (
          <>
            <SpeechBubble
              message="What does a typical week look like for you?"
              helper="Today's plan stays 15 minutes so it feels easy to begin."
            />

            <div className="rounded-[22px] bg-white border border-[#050505]/10 p-4 space-y-4">
              <div>
                <div className="mb-2 text-[15px] font-bold text-[#050505]">
                  Days you usually exercise per week
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {WEEKLY_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => updateAssessment('weeklyExercise', opt)}
                      aria-pressed={assessment.weeklyExercise === opt}
                      className={cn(
                        'min-h-[48px] rounded-[16px] border text-[15px] font-bold tabular-nums cursor-pointer',
                        assessment.weeklyExercise === opt
                          ? 'bg-[#050505] text-[#C3F535] border-[#050505]'
                          : 'bg-[#EDF4E8] text-[#050505] border-[#CFE6BF]'
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 text-[15px] font-bold text-[#050505]">
                  Typical time you have available
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {TIME_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => updateAssessment('timeAvailable', opt)}
                      aria-pressed={assessment.timeAvailable === opt}
                      className={cn(
                        'min-h-[48px] rounded-[16px] border text-[14px] font-bold tabular-nums cursor-pointer',
                        assessment.timeAvailable === opt
                          ? 'bg-[#050505] text-[#C3F535] border-[#050505]'
                          : 'bg-[#EDF4E8] text-[#050505] border-[#CFE6BF]'
                      )}
                    >
                      {opt} min
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : null}

        {step === 7 ? (
          <>
            <SpeechBubble
              message="What equipment do you have nearby?"
              helper="Today's plan uses no equipment."
            />
            <div className="space-y-2.5">
              {EQUIPMENT_OPTIONS.map((opt) => (
                <OptionCard
                  key={opt.value}
                  title={opt.label}
                  description={opt.desc}
                  selected={assessment.equipment === opt.value}
                  onClick={() => updateAssessment('equipment', opt.value)}
                />
              ))}
            </div>
          </>
        ) : null}

        {step === 8 ? (
          <>
            <SpeechBubble
              message="Last check-in: how does your body feel right now?"
              helper={
                assessment.energy === 'Low' ||
                assessment.soreness === 'Quite sore'
                  ? "Got it — I'll suggest a gentler pace on your plan next."
                  : 'Checking in helps us match today’s intensity to your energy.'
              }
            />

            <div className="rounded-[22px] bg-white border border-[#050505]/10 p-4 space-y-4">
              <SegmentedControl
                label="Energy today"
                options={['Low', 'Okay', 'High'] as const}
                value={assessment.energy}
                onChange={(val) => updateAssessment('energy', val)}
              />
              <SegmentedControl
                label="Mood"
                options={['Low', 'Calm', 'Upbeat'] as const}
                value={assessment.mood}
                onChange={(val) => updateAssessment('mood', val)}
              />
              <SegmentedControl
                label="Muscle soreness"
                options={['None', 'A little', 'Quite sore'] as const}
                value={assessment.soreness}
                onChange={(val) => updateAssessment('soreness', val)}
              />
            </div>
          </>
        ) : null}
      </main>

      <footer className="border-t border-[#050505]/8 bg-[#F8F9F8] px-5 py-4">
        <Button
          variant="default"
          size="lg"
          className="w-full"
          onClick={handleNext}
        >
          <span>{step === TOTAL_QUESTIONS ? 'See my plan' : 'Continue'}</span>
          <ArrowRight className="h-5 w-5 text-[#C3F535]" strokeWidth={2.2} aria-hidden="true" />
        </Button>
      </footer>
    </div>
  );
}
