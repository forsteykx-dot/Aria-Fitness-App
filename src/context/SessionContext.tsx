import React, { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { WORKOUT_EXERCISES } from '@/src/data/workout';
import {
  AssessmentState,
  Exercise,
  ExerciseDifficultyOverride,
  IntensityLevel,
  RedFlagVariant,
  WorkoutSheetType,
} from '@/src/types/session';

interface ToastState {
  message: string;
  undoExerciseId?: string;
  undoPrevOverride?: ExerciseDifficultyOverride;
}

interface SessionContextValue {
  assessment: AssessmentState;
  updateAssessment: <K extends keyof AssessmentState>(
    key: K,
    value: AssessmentState[K]
  ) => void;
  intensity: IntensityLevel;
  setIntensity: (val: IntensityLevel) => void;
  recommendedIntensity: IntensityLevel;
  spaceChecked: boolean;
  setSpaceChecked: (val: boolean) => void;

  exerciseIndex: number;
  setExerciseIndex: (idx: number) => void;
  currentExercise: Exercise;
  nextExercise: Exercise | undefined;

  overrides: Record<string, ExerciseDifficultyOverride>;
  applyDifficultyOverride: (
    exerciseId: string,
    mode: ExerciseDifficultyOverride,
    keepForNext: boolean
  ) => void;
  undoLastOverride: () => void;

  skippedIds: string[];
  skipCurrentExercise: () => void;
  adjustmentsCount: number;

  captionsOn: boolean;
  setCaptionsOn: (val: boolean) => void;
  muted: boolean;
  setMuted: (val: boolean) => void;

  activeSheet: WorkoutSheetType;
  setActiveSheet: (sheet: WorkoutSheetType) => void;

  toast: ToastState | null;
  showToast: (t: ToastState) => void;
  dismissToast: () => void;

  redFlagVariant: RedFlagVariant;
  triggerRedFlag: (variant: RedFlagVariant) => void;

  sessionMood: number | null;
  setSessionMood: (m: number) => void;
  reminderSet: boolean;
  setReminderSet: (val: boolean) => void;

  resetForNewSession: () => void;
  jumpToReviewScreen: (screenId: string) => void;
}

const DEFAULT_ASSESSMENT: AssessmentState = {
  age: 32,
  fitnessLevel: 'Just starting',
  goal: 'More energy',
  injuryAnswer: 'None',
  injuryAreas: [],
  injuryPainScore: 0,
  medicalAnswer: 'None',
  medicalConditions: [],
  medicalNote: '',
  weeklyExercise: '0',
  timeAvailable: '15',
  equipment: 'None',
  energy: 'Okay',
  mood: 'Calm',
  soreness: 'None',
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();

  const [assessment, setAssessment] =
    useState<AssessmentState>(DEFAULT_ASSESSMENT);
  const [intensity, setIntensity] = useState<IntensityLevel>('Gentle');
  const [spaceChecked, setSpaceChecked] = useState(false);

  const [exerciseIndex, setExerciseIndex] = useState(2); // 0-based; starts at 0 in live flow
  const [overrides, setOverrides] = useState<
    Record<string, ExerciseDifficultyOverride>
  >({});
  const [skippedIds, setSkippedIds] = useState<string[]>([]);
  const [adjustmentsCount, setAdjustmentsCount] = useState(0);

  const [captionsOn, setCaptionsOn] = useState(true);
  const [muted, setMuted] = useState(false);
  const [activeSheet, setActiveSheet] = useState<WorkoutSheetType>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [redFlagVariant, setRedFlagVariant] = useState<RedFlagVariant>('A');

  const [sessionMood, setSessionMood] = useState<number | null>(null);
  const [reminderSet, setReminderSet] = useState(false);

  const updateAssessment = <K extends keyof AssessmentState>(
    key: K,
    value: AssessmentState[K]
  ) => {
    setAssessment((prev) => {
      const next = { ...prev, [key]: value };
      if (
        (key === 'energy' && value === 'Low') ||
        (key === 'soreness' && value === 'Quite sore')
      ) {
        setIntensity('Gentle');
      }
      return next;
    });
  };

  const recommendedIntensity: IntensityLevel =
    assessment.energy === 'Low' || assessment.soreness === 'Quite sore'
      ? 'Gentle'
      : 'Gentle';

  const currentExercise =
    WORKOUT_EXERCISES[exerciseIndex] ?? WORKOUT_EXERCISES[0];
  const nextExercise = WORKOUT_EXERCISES[exerciseIndex + 1];

  const showToast = (t: ToastState) => {
    setToast(t);
  };

  const dismissToast = () => setToast(null);

  const applyDifficultyOverride = (
    exerciseId: string,
    mode: ExerciseDifficultyOverride,
    keepForNext: boolean
  ) => {
    const prevMode = overrides[exerciseId] ?? 'default';
    setOverrides((prev) => {
      const next = { ...prev, [exerciseId]: mode };
      if (keepForNext) {
        const startIdx = WORKOUT_EXERCISES.findIndex((e) => e.id === exerciseId);
        if (startIdx >= 0) {
          for (let i = startIdx + 1; i < WORKOUT_EXERCISES.length; i++) {
            next[WORKOUT_EXERCISES[i].id] = mode;
          }
        }
      }
      return next;
    });
    setAdjustmentsCount((c) => c + 1);
    setActiveSheet(null);
    setToast({
      message:
        mode === 'easier'
          ? 'Swapped to gentler variation'
          : 'Levelled up for this move',
      undoExerciseId: exerciseId,
      undoPrevOverride: prevMode,
    });
  };

  const undoLastOverride = () => {
    if (!toast?.undoExerciseId) return;
    const id = toast.undoExerciseId;
    const prev = toast.undoPrevOverride ?? 'default';
    setOverrides((curr) => ({ ...curr, [id]: prev }));
    setAdjustmentsCount((c) => Math.max(0, c - 1));
    setToast(null);
  };

  const skipCurrentExercise = () => {
    const id = currentExercise.id;
    setSkippedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setAdjustmentsCount((c) => c + 1);
    setActiveSheet(null);

    if (exerciseIndex + 1 >= WORKOUT_EXERCISES.length) {
      navigate('/complete');
    } else if (WORKOUT_EXERCISES[exerciseIndex + 1].phase === 'cooldown' && currentExercise.phase !== 'cooldown') {
      setExerciseIndex(exerciseIndex + 1);
      navigate('/workout/cooldown');
    } else {
      setExerciseIndex(exerciseIndex + 1);
      navigate('/workout/rest');
    }
  };

  const triggerRedFlag = (variant: RedFlagVariant) => {
    setActiveSheet(null);
    setRedFlagVariant(variant);
    navigate(`/safety/${variant}`);
  };

  const resetForNewSession = () => {
    setExerciseIndex(0);
    setOverrides({});
    setSkippedIds([]);
    setAdjustmentsCount(0);
    setActiveSheet(null);
    setToast(null);
    setSessionMood(null);
    setReminderSet(false);
  };

  const jumpToReviewScreen = (screenId: string) => {
    setActiveSheet(null);
    setToast(null);

    if (screenId === '00') {
      navigate('/login');
      return;
    }
    if (screenId === '01') {
      navigate('/');
      return;
    }
    if (['02', '03', '04', '05', '06', '07', '08', '09'].includes(screenId)) {
      const step = Number(screenId) - 1; // 02 -> step 1 .. 09 -> step 8
      if (screenId === '05') {
        setAssessment((prev) => ({
          ...prev,
          injuryAnswer: 'Yes',
          injuryAreas: ['Knees'],
          injuryPainScore: 3,
        }));
      }
      if (screenId === '06') {
        setAssessment((prev) => ({
          ...prev,
          medicalAnswer: 'Yes',
          medicalConditions: ['Heart or blood pressure'],
        }));
      }
      navigate(`/assessment/${step}`);
      return;
    }
    if (screenId === '10') {
      navigate('/readiness');
      return;
    }
    if (screenId === '11') {
      setExerciseIndex(2); // Bodyweight squats
      navigate('/workout/intro');
      return;
    }
    if (screenId === '12') {
      setExerciseIndex(2); // Bodyweight squats (or timer exercise)
      navigate('/workout/live');
      return;
    }
    if (screenId === '13') {
      setExerciseIndex(3); // Resting before Wall push-ups
      navigate('/workout/rest');
      return;
    }
    if (screenId === '14') {
      setExerciseIndex(2);
      setActiveSheet('paused');
      navigate('/workout/live');
      return;
    }
    if (screenId === '15') {
      setExerciseIndex(2);
      setActiveSheet('modify');
      navigate('/workout/live');
      return;
    }
    if (screenId === '16') {
      setExerciseIndex(2);
      setActiveSheet('too-hard');
      navigate('/workout/live');
      return;
    }
    if (screenId === '17') {
      setExerciseIndex(2);
      setActiveSheet('too-easy');
      navigate('/workout/live');
      return;
    }
    if (screenId === '18') {
      setExerciseIndex(2);
      setActiveSheet('break');
      navigate('/workout/live');
      return;
    }
    if (screenId === '19') {
      setExerciseIndex(2);
      setActiveSheet('pain');
      navigate('/workout/live');
      return;
    }
    if (screenId === '20a') {
      triggerRedFlag('A');
      return;
    }
    if (screenId === '20b') {
      triggerRedFlag('B');
      return;
    }
    if (screenId === '20c') {
      triggerRedFlag('C');
      return;
    }
    if (screenId === '21') {
      setExerciseIndex(8); // Cat-cow stretch
      navigate('/workout/cooldown');
      return;
    }
    if (screenId === '22') {
      setAdjustmentsCount((c) => (c > 0 ? c : 2));
      navigate('/complete');
      return;
    }
    if (screenId === '23') {
      navigate('/returning');
      return;
    }
  };

  return (
    <SessionContext.Provider
      value={{
        assessment,
        updateAssessment,
        intensity,
        setIntensity,
        recommendedIntensity,
        spaceChecked,
        setSpaceChecked,
        exerciseIndex,
        setExerciseIndex,
        currentExercise,
        nextExercise,
        overrides,
        applyDifficultyOverride,
        undoLastOverride,
        skippedIds,
        skipCurrentExercise,
        adjustmentsCount,
        captionsOn,
        setCaptionsOn,
        muted,
        setMuted,
        activeSheet,
        setActiveSheet,
        toast,
        showToast,
        dismissToast,
        redFlagVariant,
        triggerRedFlag,
        sessionMood,
        setSessionMood,
        reminderSet,
        setReminderSet,
        resetForNewSession,
        jumpToReviewScreen,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return ctx;
}
