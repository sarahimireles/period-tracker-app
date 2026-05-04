import { COLORS } from './colors';

export const SYMPTOM_LIST = [
  { name: 'Acne',              severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Backaches',         severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Bloating',          severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Cramps',            severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Bodyaches',         severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Headaches',         severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Fatigue',           severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Insomnia',          severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Cravings (Salty)',  severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Cravings (Sweets)', severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Dizziness',         severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Spotting',          severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Indigestion',       severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Joint Pains',       severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Constipation',      severity: ['Mild', 'Moderate', 'Severe'] },
  { name: 'Breast Tenderness', severity: ['Mild', 'Moderate', 'Severe'] },
] as const;

export const MOODS = [
  { name: 'Happy',     emoji: '😊', color: COLORS.yellow   },
  { name: 'Sad',       emoji: '😢', color: COLORS.lavender },
  { name: 'Anxious',   emoji: '😰', color: '#c8d8f8'       },
  { name: 'Calm',      emoji: '😌', color: COLORS.green    },
  { name: 'Irritable', emoji: '😤', color: COLORS.orange   },
  { name: 'Energized', emoji: '⚡', color: COLORS.yellow   },
  { name: 'Tired',     emoji: '😴', color: '#ddd'          },
  { name: 'Romantic',  emoji: '🥰', color: COLORS.pink     },
] as const;

export const LIFESTYLE = [
  { name: 'Exercise', options: ['Light', 'Moderate', 'Intense'], emoji: '🏃' },
  { name: 'Sleep',    options: ['< 5h', '6–7h', '8h+'],          emoji: '😴' },
  { name: 'Water',    options: ['< 1L', '1–2L', '2L+'],          emoji: '💧' },
  { name: 'Alcohol',  options: ['None', 'A little', 'A lot'],    emoji: '🍷' },
  { name: 'Stress',   options: ['Low', 'Medium', 'High'],        emoji: '🧘' },
] as const;

export const DEFAULT_MEDICATIONS = [
  { name: 'Birth Control Pill', time: '9:00 AM',  reminder: true,  color: COLORS.pink,     icon: '💊' },
  { name: 'Vitamin D',          time: '8:00 AM',  reminder: true,  color: COLORS.yellow,   icon: '☀️' },
  { name: 'Iron Supplement',    time: '7:00 PM',  reminder: false, color: COLORS.orange,   icon: '🔴' },
  { name: 'Magnesium',          time: '9:00 PM',  reminder: true,  color: COLORS.lavender, icon: '🌙' },
];

export const MEDICATION_PALETTE = [
  COLORS.pink, COLORS.yellow, COLORS.lavender, COLORS.green, COLORS.orange,
];
export const MEDICATION_ICONS = ['💊', '🌿', '🫐', '⚡', '🔵'];
