import { PHASES } from '@/constants/phases';
import type { Phase, PhaseKey } from '@/types';

export function getPhaseForDay(day: number): Phase {
  for (const [key, phase] of Object.entries(PHASES)) {
    if (phase.days.includes(day)) {
      return { key: key as PhaseKey, ...phase };
    }
  }
  return { key: 'luteal', ...PHASES.luteal };
}

export function computeCycleDay(
  today: Date,
  cycleStartDate: Date,
  cycleLength: number,
): number {
  const msPerDay = 86_400_000;
  const diffDays = Math.round((today.getTime() - cycleStartDate.getTime()) / msPerDay);
  if (diffDays < 0) return 1;
  return (diffDays % cycleLength) + 1;
}

export function toDateStr(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function fromDateStr(str: string): Date {
  return new Date(str + 'T12:00:00Z');
}

export interface CalendarCell {
  date: number;
  current: boolean;
  fullDate?: Date;
}

export function buildCalendar(year: number, month: number): CalendarCell[] {
  const firstDay   = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrev  = new Date(year, month, 0).getDate();
  const cells: CalendarCell[] = [];

  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ date: daysInPrev - i, current: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: d, current: true, fullDate: new Date(year, month, d) });
  }
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    cells.push({ date: d, current: false });
  }
  return cells;
}

export interface WeekDay {
  date: number;
  dayName: string;
  cycleDay: number;
  isToday: boolean;
}

const WEEKDAY_NAMES = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function getWeekDays(
  today: Date,
  cycleStartDate: Date,
  cycleLength: number,
): WeekDay[] {
  const todayCycleDay = computeCycleDay(today, cycleStartDate, cycleLength);
  const days: WeekDay[] = [];

  for (let i = -3; i <= 3; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    let cDay = todayCycleDay + i;
    // Wrap cycle day
    if (cDay < 1) cDay += cycleLength;
    if (cDay > cycleLength) cDay -= cycleLength;
    days.push({
      date:     d.getDate(),
      dayName:  WEEKDAY_NAMES[d.getDay()],
      cycleDay: cDay,
      isToday:  i === 0,
    });
  }
  return days;
}

export function getCalendarDayPhaseColor(
  calDate: Date,
  cycleStartDate: Date,
  cycleLength: number,
  loggedDates: Set<string>,
): { bg: string; text: string; strong: boolean; border: string | null } | null {
  const msPerDay = 86_400_000;
  const diff = Math.round((calDate.getTime() - cycleStartDate.getTime()) / msPerDay);
  const cDay = ((diff % cycleLength) + cycleLength) % cycleLength + 1;

  if (diff < 0) return null;

  const dateStr = toDateStr(calDate);
  const isLogged = loggedDates.has(dateStr);

  if (cDay >= 1 && cDay <= 5) {
    return {
      bg:     isLogged ? '#F296BD' : '#F296BD33',
      text:   isLogged ? '#fff'    : '#9B2D52',
      strong: isLogged,
      border: null,
    };
  }
  if (cDay >= 6 && cDay <= 11)
    return { bg: '#FCCA5966', text: '#4a3000', strong: false, border: null };
  if (cDay === 14)
    return { bg: '#267F5333', text: '#1a1a1a', strong: true, border: 'solid' };
  if (cDay >= 12 && cDay <= 16)
    return { bg: '#267F5322', text: '#1a1a1a', strong: false, border: 'dotted' };
  if (cDay >= 17 && cDay <= cycleLength)
    return { bg: '#99B7F555', text: '#1a1a1a', strong: false, border: null };

  return null;
}

export function nextPeriodDate(cycleStartDate: Date, cycleLength: number, today: Date): Date {
  const currentDay = computeCycleDay(today, cycleStartDate, cycleLength);
  const daysLeft = cycleLength - currentDay + 1;
  const next = new Date(today);
  next.setDate(today.getDate() + daysLeft);
  return next;
}

export function formatDateShort(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatDateLong(date: Date): string {
  return date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
}
