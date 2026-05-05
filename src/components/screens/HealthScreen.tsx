'use client';

import { useState, useTransition } from 'react';
import { Card } from '@/components/ui';
import { DAY_INFO } from '@/constants/dayInfo';
import { COLORS } from '@/constants/colors';
import { addMedication, removeMedication, toggleMedicationTaken, toggleMedicationReminder } from '@/actions/medications';
import { toDateStr } from '@/lib/cycle';
import type { Phase, MedicationData } from '@/types';

const PHASE_CARD_STYLES = {
  period:     { bg: 'rgba(242,150,189,0.15)', border: 'rgba(242,150,189,0.35)', label: '#9B2D52', body: '#5a2035', divider: 'rgba(242,150,189,0.2)', dot: '#c4607d' },
  follicular: { bg: 'rgba(252,202,89,0.15)',  border: 'rgba(252,202,89,0.35)',  label: '#7A5000', body: '#4a3000', divider: 'rgba(252,202,89,0.2)',  dot: '#a07000' },
  ovulation:  { bg: 'rgba(38,127,83,0.12)',   border: 'rgba(38,127,83,0.3)',    label: '#1a5c3a', body: '#0d3322', divider: 'rgba(38,127,83,0.15)',  dot: '#267F53' },
  luteal:     { bg: 'rgba(153,183,245,0.15)', border: 'rgba(153,183,245,0.35)', label: '#2a4a9e', body: '#1a2f6e', divider: 'rgba(153,183,245,0.2)', dot: '#4a6abf' },
};

interface HealthScreenProps {
  phase:        Phase;
  cycleDay:     number;
  medications:  MedicationData[];
  today:        Date;
}

export function HealthScreen({ phase, cycleDay, medications: initialMeds, today }: HealthScreenProps) {
  const [meds, setMeds]           = useState(initialMeds);
  const [showAddMed, setShowAdd]  = useState(false);
  const [newName, setNewName]     = useState('');
  const [newTime, setNewTime]     = useState('08:00');
  const [isPending, startTransition] = useTransition();

  const info  = DAY_INFO[cycleDay] ?? DAY_INFO[28];
  const card  = PHASE_CARD_STYLES[phase.key] ?? PHASE_CARD_STYLES.luteal;
  const todayStr = toDateStr(today);
  const takenCount = meds.filter(m => m.takenToday).length;

  const handleToggleTaken = (id: number) => {
    setMeds(prev => prev.map(m => m.id === id ? { ...m, takenToday: !m.takenToday } : m));
    startTransition(() => toggleMedicationTaken(id, todayStr));
  };

  const handleToggleReminder = (id: number) => {
    setMeds(prev => prev.map(m => m.id === id ? { ...m, reminder: !m.reminder } : m));
    startTransition(() => toggleMedicationReminder(id));
  };

  const handleRemove = (id: number) => {
    setMeds(prev => prev.filter(m => m.id !== id));
    startTransition(() => removeMedication(id));
  };

  const handleAdd = () => {
    if (!newName.trim()) return;
    startTransition(async () => {
      await addMedication(newName.trim(), newTime);
      setNewName('');
      setNewTime('08:00');
      setShowAdd(false);
    });
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 lg:pb-8 bg-off-white w-full lg:max-w-2xl lg:mx-auto" id="main-content">

      {/* Header */}
      <header className="px-5 pt-5 flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-dark">
            Health <em className="font-serif not-italic" style={{ color: phase.accent }}>Hub</em>
          </h1>
          <p className="text-sm text-muted mt-0.5" aria-live="polite">
            {info.phase} · Day {cycleDay} of {28}
          </p>
        </div>
        <div
          className="rounded-xl px-3 py-1.5 border"
          style={{ backgroundColor: `${phase.accent}22`, borderColor: `${phase.accent}44` }}
        >
          <span className="text-xs font-bold text-accent">Day {cycleDay}</span>
        </div>
      </header>

      {/* Phase Intel */}
      <section
        aria-label="Today's phase information"
        className="mx-4 mt-4 rounded-2xl overflow-hidden border"
        style={{ backgroundColor: card.bg, borderColor: card.border }}
      >
        <div className="p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider mb-1.5" style={{ color: card.label }}>
            Day {cycleDay} · {info.title}
          </p>
          <p className="text-sm leading-relaxed" style={{ color: card.body }}>
            {info.body}
          </p>
        </div>

        {[
          { key: 'eat',      label: '🥗 Eat',      items: info.eat           },
          { key: 'avoid',    label: '🚫 Avoid',    items: info.avoid         },
          { key: 'exercise', label: '🏃 Exercise', items: [info.exercise]    },
          { key: 'mood',     label: '🧠 Mood',     items: [info.mood]        },
        ].map(row => (
          <div
            key={row.key}
            className="px-5 py-3"
            style={{ borderTop: `1px solid ${card.divider}` }}
          >
            <p className="text-xs font-bold mb-1.5" style={{ color: card.label }}>{row.label}</p>
            <ul role="list" className="space-y-1">
              {row.items.map((item, j) => (
                <li key={j} className="flex items-start gap-2">
                  <div
                    className="w-1 h-1 rounded-full mt-2 shrink-0"
                    style={{ backgroundColor: card.dot }}
                    aria-hidden="true"
                  />
                  <span className="text-xs leading-relaxed" style={{ color: card.body }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Medications */}
      <section aria-label={`Medications and supplements — ${takenCount} of ${meds.length} taken today`} className="mx-4 mt-4">
        <h2 className="text-[11px] font-bold uppercase tracking-wider text-muted mb-2">
          Medications & Supplements · {takenCount}/{meds.length} taken
        </h2>

        <ul role="list" className="space-y-2">
          {meds.map(med => (
            <li key={med.id}>
              <Card
                className="px-4 py-3 flex items-center gap-3"
                style={{ opacity: med.takenToday ? 0.7 : 1, transition: 'opacity 0.2s' } as React.CSSProperties}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                  style={{ backgroundColor: `${med.color}22` }}
                  aria-hidden="true"
                >
                  {med.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-semibold text-dark"
                    style={{ textDecoration: med.takenToday ? 'line-through' : 'none' }}
                  >
                    {med.name}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] text-muted">⏰ {med.time}</span>
                    <button
                      onClick={() => handleToggleReminder(med.id)}
                      aria-label={`${med.reminder ? 'Disable' : 'Enable'} reminder for ${med.name}`}
                      aria-pressed={med.reminder}
                      className="rounded-full px-2 py-0.5 text-[10px] font-semibold border-0"
                      style={{
                        backgroundColor: med.reminder ? `${med.color}22` : '#f5f5f5',
                        color:           med.reminder ? med.color        : '#bbb',
                      }}
                    >
                      {med.reminder ? '🔔 On' : '🔕 Off'}
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleRemove(med.id)}
                    aria-label={`Remove ${med.name}`}
                    className="text-gray-300 hover:text-gray-500 text-lg leading-none p-1 transition-colors"
                  >
                    ×
                  </button>
                  <button
                    onClick={() => handleToggleTaken(med.id)}
                    aria-label={`Mark ${med.name} as ${med.takenToday ? 'not taken' : 'taken'}`}
                    aria-pressed={med.takenToday}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm border-2 transition-all duration-200"
                    style={{
                      backgroundColor: med.takenToday ? med.color    : 'white',
                      borderColor:     med.takenToday ? med.color    : '#e0e0e0',
                      color:           med.takenToday ? 'white'      : '#ccc',
                    }}
                  >
                    ✓
                  </button>
                </div>
              </Card>
            </li>
          ))}
        </ul>

        {/* Add medication form */}
        {showAddMed ? (
          <Card className="p-4 mt-2">
            <label htmlFor="med-name" className="sr-only">Medication or supplement name</label>
            <input
              id="med-name"
              value={newName}
              onChange={e => setNewName(e.target.value)}
              placeholder="Medication or supplement name"
              className="w-full rounded-xl px-3 py-2.5 text-sm border-[1.5px] border-accent outline-none mb-2"
              autoFocus
            />
            <div className="flex gap-2 items-center mb-3">
              <label htmlFor="med-time" className="text-xs text-muted shrink-0">⏰ Time</label>
              <input
                id="med-time"
                type="time"
                value={newTime}
                onChange={e => setNewTime(e.target.value)}
                className="flex-1 rounded-xl px-3 py-2 text-sm border-[1.5px] border-gray-200 outline-none"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowAdd(false)}
                className="flex-1 py-2.5 rounded-xl border-[1.5px] border-gray-200 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                disabled={isPending || !newName.trim()}
                className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white border-0 disabled:opacity-50"
                style={{ backgroundColor: phase.accent }}
              >
                Add
              </button>
            </div>
          </Card>
        ) : (
          <button
            onClick={() => setShowAdd(true)}
            className="w-full mt-2 py-3 rounded-2xl border-[1.5px] border-dashed text-sm font-semibold flex items-center justify-center gap-1.5 transition-opacity hover:opacity-80"
            style={{
              borderColor:     `${phase.accent}88`,
              backgroundColor: `${phase.accent}0a`,
              color:           phase.accent,
            }}
          >
            <span aria-hidden="true" className="text-lg">+</span>
            Add Medication or Supplement
          </button>
        )}

        {/* Progress bar */}
        {meds.length > 0 && (
          <Card className="p-4 mt-2">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-semibold">Today's progress</span>
              <span className="text-sm font-bold text-accent">{takenCount}/{meds.length}</span>
            </div>
            <div
              className="h-2 bg-gray-100 rounded-full"
              role="progressbar"
              aria-valuenow={takenCount}
              aria-valuemax={meds.length}
              aria-label={`${takenCount} of ${meds.length} medications taken`}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${(takenCount / meds.length) * 100}%`, backgroundColor: phase.accent }}
              />
            </div>
            <p className="text-[11px] text-muted mt-1.5">
              {takenCount === meds.length ? '🎉 All done for today!' : `${meds.length - takenCount} remaining`}
            </p>
          </Card>
        )}
      </section>
    </div>
  );
}
