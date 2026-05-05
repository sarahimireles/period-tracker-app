'use client';

import { useState, useRef, useCallback } from 'react';
import { buildCalendar, getCalendarDayPhaseColor, toDateStr } from '@/lib/cycle';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons';
import { Button } from '@/components/ui';
import { COLORS } from '@/constants/colors';
import type { Phase, AppSettings } from '@/types';

const DAY_HEADERS = ['Su', 'M', 'Tu', 'W', 'Th', 'F', 'Sa'];

interface CalendarScreenProps {
  phase:          Phase;
  settings:       AppSettings;
  today:          Date;
  loggedDates:    string[];
  onLogPeriod:    () => void;
}

export function CalendarScreen({ phase, settings, today, loggedDates, onLogPeriod }: CalendarScreenProps) {
  const [viewMonth, setViewMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const gridRef = useRef<HTMLDivElement>(null);

  const year  = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const cells = buildCalendar(year, month);
  const loggedSet = new Set(loggedDates);
  const todayStr  = toDateStr(today);

  const prevMonth = () => setViewMonth(m => new Date(m.getFullYear(), m.getMonth() - 1, 1));
  const nextMonth = () => setViewMonth(m => new Date(m.getFullYear(), m.getMonth() + 1, 1));

  // Arrow-key navigation for the calendar grid
  const handleGridKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    const cells = gridRef.current?.querySelectorAll<HTMLElement>('[role="gridcell"][tabindex="0"], [role="gridcell"]:not([aria-disabled="true"])');
    if (!cells) return;
    const arr = Array.from(cells);
    const idx = arr.indexOf(document.activeElement as HTMLElement);
    if (idx === -1) return;

    let next = -1;
    if (e.key === 'ArrowRight') next = idx + 1;
    if (e.key === 'ArrowLeft')  next = idx - 1;
    if (e.key === 'ArrowDown')  next = idx + 7;
    if (e.key === 'ArrowUp')    next = idx - 7;

    if (next >= 0 && next < arr.length) {
      e.preventDefault();
      arr[next].focus();
    }
  }, []);

  return (
    <div className="flex-1 overflow-y-auto pb-20 lg:pb-8 bg-off-white w-full lg:max-w-2xl lg:mx-auto" id="main-content">

      {/* Month header */}
      <header className="px-5 pt-4 pb-0">
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prevMonth}
            aria-label="Previous month"
            className="p-2 rounded-lg hover:bg-black/5 text-dark"
          >
            <ChevronLeftIcon />
          </button>
          <div className="text-center">
            <h1 className="text-xl font-bold text-dark">
              {viewMonth.toLocaleString('default', { month: 'long' })}
            </h1>
            <p className="text-xs text-muted" aria-live="polite">
              {viewMonth.toLocaleString('default', { year: 'numeric' })} · {phase.name}
            </p>
          </div>
          <button
            onClick={nextMonth}
            aria-label="Next month"
            className="p-2 rounded-lg hover:bg-black/5 text-dark"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </header>

      {/* Log buttons */}
      <div className="flex gap-2.5 px-5 pt-3">
        <Button variant="outline" size="sm" onClick={onLogPeriod} className="flex-1">
          Log Period
        </Button>
        <Button variant="outline" size="sm" className="flex-1">
          Log Ovulation
        </Button>
      </div>

      {/* Day-of-week headers */}
      <div
        className="grid grid-cols-7 px-3 pt-4 pb-1"
        role="row"
        aria-label="Days of week"
      >
        {DAY_HEADERS.map(d => (
          <div
            key={d}
            role="columnheader"
            aria-label={d}
            className="text-center text-[11px] font-semibold text-muted"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div
        ref={gridRef}
        role="grid"
        aria-label={`${viewMonth.toLocaleString('default', { month: 'long', year: 'numeric' })} calendar`}
        className="grid grid-cols-7 px-3 gap-y-1.5"
        onKeyDown={handleGridKeyDown}
      >
        {cells.map((cell, i) => {
          if (!cell.current || !cell.fullDate) {
            return (
              <div key={i} role="gridcell" aria-disabled="true" className="flex justify-center items-center py-1">
                <span className="w-9 h-9 flex items-center justify-center text-[13px] text-gray-300">
                  {cell.date}
                </span>
              </div>
            );
          }

          const coloring  = getCalendarDayPhaseColor(cell.fullDate, settings.cycleStartDate, settings.cycleLength, loggedSet);
          const dateStr   = toDateStr(cell.fullDate);
          const isToday   = dateStr === todayStr;
          const label     = cell.fullDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

          return (
            <div
              key={i}
              role="gridcell"
              tabIndex={0}
              aria-label={label + (isToday ? ' (today)' : '')}
              aria-current={isToday ? 'date' : undefined}
              aria-pressed={coloring?.strong ?? undefined}
              className="flex justify-center items-center py-1 cursor-pointer"
              style={{ outline: 'none' }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-[13px] transition-all duration-150"
                style={{
                  backgroundColor: coloring?.bg ?? 'transparent',
                  color:           coloring?.text ?? COLORS.dark,
                  fontWeight:      coloring?.strong ? 700 : 400,
                  border: isToday
                    ? '2.5px solid #1a1a1a'
                    : coloring?.border === 'solid'
                    ? '2.5px solid #1a5c3a'
                    : coloring?.border === 'dotted'
                    ? '2px dotted #1a5c3a'
                    : '2.5px solid transparent',
                } as React.CSSProperties}
              >
                {cell.date}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <section aria-label="Calendar legend" className="px-5 pt-4 flex flex-wrap gap-x-4 gap-y-2">
        {[
          { label: 'Period (logged)',    bg: '#F296BD',   border: null,     textColor: '#9B2D52'  },
          { label: 'Period (projected)', bg: '#F296BD33', border: null,     textColor: '#9B2D52'  },
          { label: 'Follicular',         bg: '#FCCA5966', border: null,     textColor: '#767676'  },
          { label: 'Ovulation peak',     bg: '#267F5333', border: 'solid',  textColor: '#767676'  },
          { label: 'Fertile window',     bg: '#267F5322', border: 'dotted', textColor: '#767676'  },
          { label: 'Luteal',             bg: '#99B7F555', border: null,     textColor: '#767676'  },
        ].map(l => (
          <div key={l.label} className="flex items-center gap-1.5">
            <div
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{
                backgroundColor: l.bg,
                border: l.border === 'solid'
                  ? '2px solid #1a5c3a'
                  : l.border === 'dotted'
                  ? '2px dotted #1a5c3a'
                  : '1.5px solid rgba(0,0,0,0.1)',
              }}
              aria-hidden="true"
            />
            <span className="text-[11px] text-muted">{l.label}</span>
          </div>
        ))}
      </section>
    </div>
  );
}

