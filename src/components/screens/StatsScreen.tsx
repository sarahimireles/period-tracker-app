'use client';

import { COLORS } from '@/constants/colors';
import { Card } from '@/components/ui';
import type { Phase, CycleHistoryEntry, AppSettings } from '@/types';

interface SymptomCount { name: string; count: number; }

interface StatsScreenProps {
  phase:          Phase;
  cycleDay:       number;
  settings:       AppSettings;
  cycleHistory:   CycleHistoryEntry[];
  topSymptoms:    SymptomCount[];
}

const SYMPTOM_COLORS = [COLORS.pink, COLORS.orange, COLORS.lavender, COLORS.yellow, COLORS.green, COLORS.pink];

const PHASE_BREAKDOWN = [
  { name: 'Period',      days: 5,  color: COLORS.orange   },
  { name: 'Follicular',  days: 6,  color: COLORS.yellow   },
  { name: 'Ovulation',   days: 5,  color: COLORS.green    },
  { name: 'Luteal',      days: 12, color: COLORS.lavender },
];

export function StatsScreen({ phase, cycleDay, settings, cycleHistory, topSymptoms }: StatsScreenProps) {
  const avgCycle = cycleHistory.length
    ? Math.round(cycleHistory.reduce((s, c) => s + c.length, 0) / cycleHistory.length)
    : settings.cycleLength;

  const daysLeft = Math.max(0, settings.cycleLength - cycleDay);

  // SVG donut
  const donutR  = 52, donutCx = 68, donutCy = 68;
  const circ    = 2 * Math.PI * donutR;
  const total   = PHASE_BREAKDOWN.reduce((s, p) => s + p.days, 0);
  let offset    = 0;
  const slices  = PHASE_BREAKDOWN.map(p => {
    const len   = (p.days / total) * circ;
    const slice = { ...p, dasharray: `${len} ${circ - len}`, dashoffset: -(offset) + circ * 0.25 };
    offset += len;
    return slice;
  });

  const maxSymptom = topSymptoms[0]?.count ?? 1;

  return (
    <div className="flex-1 overflow-y-auto pb-20 lg:pb-8 bg-off-white w-full lg:max-w-2xl lg:mx-auto" id="main-content">
      <header className="px-5 pt-5">
        <h1 className="text-2xl font-bold text-dark">
          Your Cycle{' '}
          <em className="font-serif not-italic" style={{ color: phase.accent }}>Insights</em>
        </h1>
        <p className="text-sm text-muted mt-0.5">
          {cycleHistory.length
            ? `Based on ${cycleHistory.length} logged cycle${cycleHistory.length === 1 ? '' : 's'}`
            : 'Start logging to see your trends'}
        </p>
      </header>

      {/* Average cycle hero */}
      <section aria-label="Average cycle length" className="mx-5 mt-4 bg-dark rounded-2xl p-5 flex gap-5 items-center">
        <div>
          <p className="text-xs text-white/60 mb-1">Average Cycle</p>
          <p className="text-5xl font-extrabold text-white leading-none">{avgCycle}</p>
          <p className="text-xs text-white/50 mt-1">days</p>
        </div>
        {cycleHistory.length > 0 ? (
          <div className="flex-1 flex flex-col gap-2">
            {cycleHistory.slice(0, 4).map((c, i) => (
              <div key={i}>
                <div className="flex justify-between mb-0.5">
                  <span className="text-[11px] text-white/50">
                    {new Date(c.startDate).toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}
                  </span>
                  <span className="text-[11px] text-white/70 font-semibold">{c.length}d</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${(c.length / 35) * 100}%`, backgroundColor: COLORS.orange }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="flex-1 text-xs text-white/40 italic">No cycle history yet</p>
        )}
      </section>

      {/* Phase breakdown donut */}
      <section aria-label="Phase breakdown" className="mx-5 mt-3">
        <Card className="p-4 flex items-center gap-4">
          <figure className="shrink-0 m-0" aria-label="Phase breakdown donut chart">
            <svg width="136" height="136" viewBox="0 0 136 136" role="img">
              <title>Phase breakdown: Period 5 days, Follicular 6 days, Ovulation 5 days, Luteal 12 days</title>
              {slices.map((s, i) => (
                <circle key={i} cx={donutCx} cy={donutCy} r={donutR}
                  fill="none" stroke={s.color} strokeWidth="16"
                  strokeDasharray={s.dasharray}
                  strokeDashoffset={s.dashoffset}
                />
              ))}
              <text x={donutCx} y={donutCy - 6} textAnchor="middle" fontSize="22" fontWeight="800"
                fontFamily="var(--font-dm-sans)" fill={COLORS.dark}>{settings.cycleLength}</text>
              <text x={donutCx} y={donutCy + 12} textAnchor="middle" fontSize="10"
                fill="#767676" fontFamily="var(--font-dm-sans)">days avg</text>
            </svg>
          </figure>
          <div className="flex-1">
            <h2 className="text-sm font-bold mb-2.5">Phase Breakdown</h2>
            <ul role="list" className="space-y-1.5">
              {PHASE_BREAKDOWN.map(p => (
                <li key={p.name} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: p.color }} aria-hidden="true" />
                  <span className="text-xs flex-1 text-[#555]">{p.name}</span>
                  <span className="text-xs font-semibold">{p.days}d</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </section>

      {/* Top symptoms */}
      <section aria-label="Most logged symptoms" className="mx-5 mt-3">
        <Card className="p-4">
          <h2 className="text-sm font-bold mb-3">Most Logged Symptoms</h2>
          {topSymptoms.length > 0 ? (
            <ul role="list" className="space-y-2.5">
              {topSymptoms.map((s, i) => (
                <li key={s.name}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">{s.name}</span>
                    <span className="text-xs text-muted">{s.count}× logged</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full" role="progressbar" aria-valuenow={s.count} aria-valuemax={maxSymptom} aria-label={`${s.name}: ${s.count} times`}>
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${(s.count / maxSymptom) * 100}%`, backgroundColor: SYMPTOM_COLORS[i % SYMPTOM_COLORS.length] }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted italic">Log symptoms to see your patterns</p>
          )}
        </Card>
      </section>

      {/* Next period countdown */}
      <section
        aria-label="Next period countdown"
        className="mx-5 mt-3 rounded-2xl p-4 border"
        style={{
          background: `linear-gradient(135deg, ${COLORS.pink}33, ${COLORS.lavender}44)`,
          borderColor: `${COLORS.pink}44`,
        }}
      >
        <p className="text-xs text-muted mb-1">Next period in</p>
        <div className="flex items-baseline gap-1.5">
          <span className="text-5xl font-extrabold text-dark">{daysLeft}</span>
          <span className="text-base text-muted">days</span>
        </div>
        <div className="mt-2 h-1.5 bg-white/50 rounded-full">
          <div
            className="h-full rounded-full"
            style={{
              width: `${(cycleDay / settings.cycleLength) * 100}%`,
              backgroundColor: COLORS.pink,
              transition: 'width 0.6s ease',
            }}
            role="progressbar"
            aria-valuenow={cycleDay}
            aria-valuemax={settings.cycleLength}
            aria-label={`Day ${cycleDay} of ${settings.cycleLength}`}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-muted/70">Day 1</span>
          <span className="text-[10px] text-muted/70">Day {settings.cycleLength}</span>
        </div>
      </section>
    </div>
  );
}
