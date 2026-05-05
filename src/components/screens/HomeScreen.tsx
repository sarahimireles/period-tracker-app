'use client';

import { useMemo } from 'react';
import { CycleCircle } from '@/components/CycleCircle';
import { Card } from '@/components/ui';
import { PHASE_TIPS, PREGNANCY_CHANCES } from '@/constants/phases';
import { COLORS } from '@/constants/colors';
import { getWeekDays, formatDateLong, formatDateShort, nextPeriodDate } from '@/lib/cycle';
import type { Phase, AppSettings } from '@/types';

interface HomeScreenProps {
  phase:          Phase;
  cycleDay:       number;
  settings:       AppSettings;
  today:          Date;
  onLogPeriod:    () => void;
}

export function HomeScreen({ phase, cycleDay, settings, today, onLogPeriod }: HomeScreenProps) {
  const tipIndex      = useMemo(() => Math.floor(Math.random() * 3), []);
  const weekDays      = getWeekDays(today, settings.cycleStartDate, settings.cycleLength);
  const pregnancyChance = PREGNANCY_CHANCES[phase.key];
  const chanceColor   = { High: COLORS.green, Medium: COLORS.orange, Low: COLORS.pink }[pregnancyChance];
  const nextPeriod    = nextPeriodDate(settings.cycleStartDate, settings.cycleLength, today);

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden pb-20 lg:pb-8 w-full lg:max-w-2xl lg:mx-auto" id="main-content">
      {/* Header */}
      <header className="px-5 pt-5">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-dark">
              Hello,{' '}
              <span className="italic font-serif text-dark">{settings.name}</span>
            </h1>
            <p className="text-sm text-muted mt-0.5" aria-live="polite">
              {formatDateLong(today)}
            </p>
          </div>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-sm"
            style={{ backgroundColor: phase.accent }}
            aria-hidden="true"
          >
            🌸
          </div>
        </div>
      </header>

      {/* Week strip */}
      <nav aria-label="Cycle week" className="px-4 pt-4">
        <ol className="flex gap-1 justify-center" role="list">
          {weekDays.map((d, i) => (
            <li key={i} className="flex-1 flex flex-col items-center gap-1">
              <span
                className="text-[10px] font-semibold"
                style={{ color: d.isToday ? phase.accent : '#999' }}
                aria-hidden="true"
              >
                {d.isToday ? 'Today' : d.dayName}
              </span>
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm"
                style={{
                  backgroundColor: d.isToday ? phase.accent : 'transparent',
                  color:           d.isToday ? '#fff' : COLORS.dark,
                  fontWeight:      d.isToday ? 700 : 400,
                }}
                aria-current={d.isToday ? 'date' : undefined}
                aria-label={`Cycle day ${d.cycleDay}, ${d.dayName} ${d.date}`}
              >
                {d.date}
              </div>
            </li>
          ))}
        </ol>
      </nav>

      {/* Cycle circle */}
      <section aria-label="Cycle progress" className="flex justify-center mt-2">
        <CycleCircle day={cycleDay} totalDays={settings.cycleLength} phase={phase} />
      </section>

      {/* Legend */}
      <div className="flex justify-center gap-5 -mt-1" aria-hidden="true">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.pink }} />
          <span className="text-[11px] text-muted">Period phase</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full border-2 border-[var(--color-pink)] bg-[#e8e8e8] opacity-70" />
          <span className="text-[11px] text-muted">Fertile window</span>
        </div>
      </div>

      {/* Log Period button */}
      <div className="px-5 pt-4 flex justify-center">
        <button
          onClick={onLogPeriod}
          className="flex items-center gap-1.5 px-8 py-2.5 rounded-full bg-white border-[1.5px] border-accent text-accent font-semibold text-sm transition-opacity hover:opacity-80"
          aria-label="Log your period flow for today"
        >
          Log Period
          <span aria-hidden="true" className="text-lg leading-none">+</span>
        </button>
      </div>

      {/* Info cards */}
      <section aria-label="Today's insights" className="px-5 pt-4 flex flex-col gap-3 pb-2">

        {/* Tip of the day */}
        <Card
          className="p-4"
          style={{
            background: `linear-gradient(135deg, ${phase.accent}22 0%, ${phase.blob} 100%)`,
            border:     `1px solid ${phase.accent}33`,
          } as React.CSSProperties}
        >
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0"
              style={{ backgroundColor: phase.accent }}
              aria-hidden="true"
            >
              💡
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-accent">
                Tip of the day
              </p>
              <p className="text-xs text-muted">{phase.name}</p>
            </div>
          </div>
          <p className="text-sm text-dark leading-relaxed">
            {PHASE_TIPS[phase.key][tipIndex]}
          </p>
        </Card>

        {/* Pregnancy chance */}
        <Card className="p-4 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
              style={{ backgroundColor: `${chanceColor}22` }}
              aria-hidden="true"
            >
              🌿
            </div>
            <span className="text-sm font-medium text-dark">Chances of Pregnancy</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: chanceColor }}
              aria-hidden="true"
            />
            <span
              className="text-sm font-bold"
              style={{ color: chanceColor }}
              aria-label={`Pregnancy chance: ${pregnancyChance}`}
            >
              {pregnancyChance}
            </span>
          </div>
        </Card>

        {/* Phase started on */}
        <Card className="p-4 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
              style={{ backgroundColor: `${phase.accent}22` }}
              aria-hidden="true"
            >
              📅
            </div>
            <span className="text-sm font-medium text-dark">Phase started on</span>
          </div>
          <span className="text-sm font-bold text-dark">
            {formatDateShort(settings.cycleStartDate)}
          </span>
        </Card>

        {/* Next period */}
        <Card className="p-4 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
              style={{ backgroundColor: `${COLORS.pink}22` }}
              aria-hidden="true"
            >
              🔁
            </div>
            <span className="text-sm font-medium text-dark">Next period on</span>
          </div>
          <span className="text-sm font-bold text-pink">
            {formatDateShort(nextPeriod)}
          </span>
        </Card>

      </section>
    </div>
  );
}
