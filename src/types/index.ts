export type PhaseKey = 'period' | 'follicular' | 'ovulation' | 'luteal';
export type FlowLevel = 'light' | 'medium' | 'heavy' | 'spotting';
export type TabId = 'home' | 'calendar' | 'health' | 'stats' | 'settings';

export interface Phase {
  key: PhaseKey;
  name: string;
  bg: string;
  accent: string;
  circle: string;
  blob: string;
  emoji: string;
  days: number[];
}

export interface AppSettings {
  id: number;
  name: string;
  cycleLength: number;
  periodLength: number;
  cycleStartDate: Date;
}

export interface MedicationData {
  id: number;
  name: string;
  time: string;
  reminder: boolean;
  color: string;
  icon: string;
  sortOrder: number;
  takenToday: boolean;
}

export interface DailyLogData {
  symptoms: Record<string, number | null>;
  moods: string[];
  lifestyle: Record<string, number>;
  notes: string;
}

export interface CycleHistoryEntry {
  id: number;
  startDate: Date;
  length: number;
  periodLength: number;
}

export interface DayInfo {
  phase: string;
  title: string;
  body: string;
  eat: string[];
  avoid: string[];
  exercise: string;
  mood: string;
}
