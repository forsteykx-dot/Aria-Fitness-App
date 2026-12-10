export type Phase = 'warmup' | 'main' | 'cooldown';

export type IntensityLevel = 'Gentle' | 'Steady' | 'Energised';

export type FitnessLevel = 'Just starting' | 'Some experience' | 'Fairly active';

export type MainGoal =
  | 'More energy'
  | 'Build strength'
  | 'Move more easily'
  | 'Build a habit'
  | 'Feel less stressed';

export type WeeklyExercise = '0' | '1-2' | '3-4' | '5+';

export type TimeAvailable = '10' | '15' | '20' | '30';

export type EquipmentOption = 'None' | 'Mat' | 'Resistance bands' | 'Dumbbells';

export type EnergyLevel = 'Low' | 'Okay' | 'High';

export type MoodLevel = 'Low' | 'Calm' | 'Upbeat';

export type SorenessLevel = 'None' | 'A little' | 'Quite sore';

export type SafetyAnswer = 'None' | 'Yes' | 'Prefer not to say';

export type RedFlagVariant = 'A' | 'B' | 'C';

export type AvatarState = 'idle' | 'speaking' | 'listening' | 'demonstrating';

export type WorkoutSheetType =
  | null
  | 'paused'
  | 'modify'
  | 'too-hard'
  | 'too-easy'
  | 'break'
  | 'pain';

export interface ExerciseVariation {
  name: string;
  prescription: string;
  detail: string;
  durationSec?: number;
  reps?: number;
  sets?: number;
}

export interface Exercise {
  id: string;
  index: number; // 1..10
  phase: Phase;
  name: string;
  mode: 'timer' | 'reps';
  durationSec?: number;
  reps?: number;
  sets?: number;
  perSide?: boolean;
  displayDuration: string;
  whyItMatters: string;
  targetMuscle: string;
  formCues: [string, string, string];
  liveCoachingLine: string;
  motivationLine: string;
  demoSlot: 'idle' | 'demo-1' | 'demo-2' | 'demo-3' | 'demo-4';
  easierVariation: ExerciseVariation;
  harderVariation: ExerciseVariation;
}

export type ExerciseDifficultyOverride = 'default' | 'easier' | 'harder';

export interface AssessmentState {
  age: number;
  fitnessLevel: FitnessLevel;
  goal: MainGoal;
  injuryAnswer: SafetyAnswer;
  injuryAreas: string[];
  injuryPainScore: number;
  medicalAnswer: SafetyAnswer;
  medicalConditions: string[];
  medicalNote: string;
  weeklyExercise: WeeklyExercise;
  timeAvailable: TimeAvailable;
  equipment: EquipmentOption;
  energy: EnergyLevel;
  mood: MoodLevel;
  soreness: SorenessLevel;
}

export interface ReviewScreenItem {
  id: string;
  number: string;
  title: string;
  group: 'A. First-time path' | 'B. Adjustments' | 'C. Safety' | 'D. Cool-down & close';
  description: string;
}
