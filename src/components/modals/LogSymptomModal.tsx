'use client';

import { useState, useTransition } from 'react';
import { Modal } from '@/components/ui';
import { SYMPTOM_LIST, MOODS, LIFESTYLE } from '@/constants/symptoms';
import { COLORS } from '@/constants/colors';
import { upsertDailyLog } from '@/actions/dailyLogs';
import { toDateStr } from '@/lib/cycle';
import type { Phase, DailyLogData } from '@/types';

type TabId = 'SYMPTOMS' | 'MOODS' | 'LIFESTYLE' | 'NOTES';
const TABS: TabId[] = ['SYMPTOMS', 'MOODS', 'LIFESTYLE', 'NOTES'];

interface LogSymptomModalProps {
  open:          boolean;
  onClose:       () => void;
  phase:         Phase;
  today:         Date;
  initialData?:  DailyLogData;
}

export function LogSymptomModal({ open, onClose, phase, today, initialData }: LogSymptomModalProps) {
  const [tab,       setTab]       = useState<TabId>('SYMPTOMS');
  const [symptoms,  setSymptoms]  = useState<Record<string, number | null>>(initialData?.symptoms ?? {});
  const [moods,     setMoods]     = useState<string[]>(initialData?.moods ?? []);
  const [lifestyle, setLifestyle] = useState<Record<string, number>>(initialData?.lifestyle ?? {});
  const [notes,     setNotes]     = useState<string>(initialData?.notes ?? '');
  const [saved,     setSaved]     = useState(false);
  const [isPending, startTransition] = useTransition();

  const todayStr    = toDateStr(today);
  const displayDate = today.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });

  const toggleMood = (name: string) =>
    setMoods(prev => prev.includes(name) ? prev.filter(m => m !== name) : [...prev, name]);

  const handleSave = () => {
    startTransition(async () => {
      await upsertDailyLog(todayStr, { symptoms, moods, lifestyle, notes });
      setSaved(true);
      setTimeout(() => { setSaved(false); onClose(); }, 800);
    });
  };

  return (
    <Modal open={open} onClose={onClose} title="Log Symptoms" titleId="log-symptom-title" className="h-[88dvh] md:h-auto">

      {/* Header */}
      <div className="px-5 py-3 flex justify-between items-center border-b border-gray-100">
        <button onClick={onClose} className="text-sm text-muted hover:text-dark" aria-label="Cancel">Cancel</button>
        <span className="text-sm font-bold text-dark">{displayDate}</span>
        <button
          onClick={handleSave}
          disabled={isPending}
          className="text-sm font-bold text-accent disabled:opacity-40"
          aria-label="Save today's log"
        >
          {saved ? '✓ Saved' : 'Save'}
        </button>
      </div>

      {/* Tab bar */}
      <div role="tablist" aria-label="Log sections" className="flex border-b border-gray-100">
        {TABS.map(t => (
          <button
            key={t}
            role="tab"
            id={`tab-${t}`}
            aria-selected={tab === t}
            aria-controls={`panel-${t}`}
            onClick={() => setTab(t)}
            className="flex-1 py-2.5 text-[11px] font-semibold border-b-2 transition-all duration-150"
            style={{
              color:       tab === t ? COLORS.dark : '#aaa',
              borderColor: tab === t ? phase.accent : 'transparent',
              fontWeight:  tab === t ? 700 : 500,
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab panels */}
      <div className="flex-1 overflow-y-auto">

        {/* Symptoms */}
        <div
          id={`panel-SYMPTOMS`}
          role="tabpanel"
          aria-labelledby="tab-SYMPTOMS"
          hidden={tab !== 'SYMPTOMS'}
        >
          <ul role="list">
            {SYMPTOM_LIST.map(s => (
              <li key={s.name} className="flex items-center px-5 py-3 border-b border-gray-50">
                <span className="flex-1 text-sm text-dark">{s.name}</span>
                <div
                  role="radiogroup"
                  aria-label={`${s.name} severity`}
                  className="flex bg-gray-100 rounded-full overflow-hidden border border-gray-200"
                >
                  {s.severity.map((label, i) => (
                    <button
                      key={i}
                      role="radio"
                      aria-checked={symptoms[s.name] === i}
                      aria-label={`${s.name}: ${label}`}
                      onClick={() => setSymptoms(prev => ({ ...prev, [s.name]: prev[s.name] === i ? null : i }))}
                      className="w-12 h-8 text-[11px] font-semibold transition-colors duration-150"
                      style={{
                        backgroundColor: symptoms[s.name] === i ? phase.accent : 'transparent',
                        color:           symptoms[s.name] === i ? 'white'       : '#888',
                        borderRadius:    i === 0 ? '9999px 0 0 9999px' : i === s.severity.length - 1 ? '0 9999px 9999px 0' : '0',
                      }}
                    >
                      {label[0]}
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Moods */}
        <div
          id="panel-MOODS"
          role="tabpanel"
          aria-labelledby="tab-MOODS"
          hidden={tab !== 'MOODS'}
          className="p-5"
        >
          <p className="text-sm text-muted mb-4">How are you feeling today?</p>
          <ul
            role="list"
            className="grid grid-cols-4 gap-2.5"
            aria-label="Mood selection — select all that apply"
          >
            {MOODS.map(m => (
              <li key={m.name}>
                <button
                  role="checkbox"
                  aria-checked={moods.includes(m.name)}
                  onClick={() => toggleMood(m.name)}
                  className="w-full flex flex-col items-center p-3 rounded-2xl border-[1.5px] transition-all duration-150"
                  style={{
                    backgroundColor: moods.includes(m.name) ? m.color   : '#f8f8f8',
                    borderColor:     moods.includes(m.name) ? m.color   : 'transparent',
                  }}
                >
                  <span className="text-3xl" aria-hidden="true">{m.emoji}</span>
                  <span className="text-[10px] mt-1 font-medium text-center text-dark">{m.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Lifestyle */}
        <div
          id="panel-LIFESTYLE"
          role="tabpanel"
          aria-labelledby="tab-LIFESTYLE"
          hidden={tab !== 'LIFESTYLE'}
          className="p-5 space-y-5"
        >
          {LIFESTYLE.map(l => (
            <fieldset key={l.name}>
              <legend className="flex items-center gap-2 text-sm font-semibold text-dark mb-2">
                <span aria-hidden="true">{l.emoji}</span>
                {l.name}
              </legend>
              <div
                role="radiogroup"
                aria-label={`${l.name} level`}
                className="flex gap-2"
              >
                {l.options.map((opt, i) => (
                  <button
                    key={opt}
                    role="radio"
                    aria-checked={lifestyle[l.name] === i}
                    onClick={() => setLifestyle(prev => ({ ...prev, [l.name]: i }))}
                    className="flex-1 py-2.5 rounded-xl border-[1.5px] text-xs font-semibold transition-all duration-150"
                    style={{
                      borderColor:     lifestyle[l.name] === i ? phase.accent : '#e8e8e8',
                      backgroundColor: lifestyle[l.name] === i ? `${phase.accent}22` : 'white',
                      color:           lifestyle[l.name] === i ? phase.accent : '#888',
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>

        {/* Notes */}
        <div
          id="panel-NOTES"
          role="tabpanel"
          aria-labelledby="tab-NOTES"
          hidden={tab !== 'NOTES'}
          className="p-5"
        >
          <label htmlFor="daily-notes" className="block text-sm text-muted mb-2.5">
            Any notes for today?
          </label>
          <textarea
            id="daily-notes"
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Write anything — how you're feeling, what you noticed…"
            rows={7}
            className="w-full rounded-2xl p-4 text-sm leading-relaxed border-[1.5px] outline-none resize-none transition-colors"
            style={{ borderColor: notes ? phase.accent : '#e8e8e8' }}
          />
          <p className="text-[11px] text-muted mt-1.5 text-right" aria-live="polite">
            {notes.length} characters
          </p>
        </div>

      </div>
    </Modal>
  );
}
