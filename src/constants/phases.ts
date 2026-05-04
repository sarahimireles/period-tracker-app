import { COLORS } from './colors';
import type { Phase } from '@/types';

export const PHASES: Record<string, Omit<Phase, 'key'>> = {
  period: {
    name:   'Period Phase',
    bg:     '#fde8ef',
    accent: COLORS.pink,
    circle: COLORS.pink,
    blob:   '#f9c5d5',
    emoji:  '🌸',
    days:   [1, 2, 3, 4, 5],
  },
  follicular: {
    name:   'Follicular Phase',
    bg:     '#fff8e8',
    accent: COLORS.yellow,
    circle: COLORS.yellow,
    blob:   '#fdefc4',
    emoji:  '☀️',
    days:   [6, 7, 8, 9, 10, 11],
  },
  ovulation: {
    name:   'Ovulation Phase',
    bg:     '#e8f5ee',
    accent: COLORS.green,
    circle: COLORS.green,
    blob:   '#b8e0ca',
    emoji:  '💚',
    days:   [12, 13, 14, 15, 16],
  },
  luteal: {
    name:   'Luteal Phase',
    bg:     '#eaf0ff',
    accent: COLORS.lavender,
    circle: COLORS.lavender,
    blob:   '#c8d8f8',
    emoji:  '🌙',
    days:   [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28],
  },
};

export const PHASE_TIPS: Record<string, string[]> = {
  period: [
    "Rest up — your body is working hard. A heating pad can ease cramps naturally.",
    "Iron-rich foods like spinach and lentils help replenish what you lose during your period.",
    "Light movement like walking or yoga can reduce bloating and lift your mood.",
  ],
  follicular: [
    "Your energy is rising! Great time to start new projects or set intentions.",
    "Estrogen is climbing — your brain is sharp. Lean into creative and social activities.",
    "Try adding fermented foods to support gut health as your cycle resets.",
  ],
  ovulation: [
    "Peak energy day! Your body is primed for high-intensity workouts and social connection.",
    "You may notice a slight rise in body temperature — this is a natural sign of ovulation.",
    "Libido tends to peak now. This is your most fertile window of the cycle.",
  ],
  luteal: [
    "Progesterone is high — prioritize sleep and wind-down rituals this week.",
    "Cravings for carbs are normal now. Opt for complex carbs like oats and sweet potato.",
    "Magnesium-rich foods like dark chocolate and almonds can ease PMS symptoms.",
  ],
};

export const PREGNANCY_CHANCES: Record<string, 'Low' | 'Medium' | 'High'> = {
  period:     'Low',
  follicular: 'Medium',
  ovulation:  'High',
  luteal:     'Low',
};
