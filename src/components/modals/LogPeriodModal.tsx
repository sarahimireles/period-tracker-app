'use client';

import { useState, useTransition } from 'react';
import { Modal } from '@/components/ui';
import { logPeriod } from '@/actions/periodLogs';
import { toDateStr } from '@/lib/cycle';
import type { Phase, FlowLevel } from '@/types';

const FLOW_OPTIONS: { label: string; value: FlowLevel; emoji: string }[] = [
  { label: 'Spotting', value: 'spotting', emoji: '🩸' },
  { label: 'Light',    value: 'light',    emoji: '🩸🩸' },
  { label: 'Medium',   value: 'medium',   emoji: '🩸🩸🩸' },
  { label: 'Heavy',    value: 'heavy',    emoji: '🩸🩸🩸🩸' },
];

interface LogPeriodModalProps {
  open:     boolean;
  onClose:  () => void;
  phase:    Phase;
  today:    Date;
  cycleDay: number;
}

export function LogPeriodModal({ open, onClose, phase, today, cycleDay }: LogPeriodModalProps) {
  const [selected, setSelected]   = useState<FlowLevel | null>(null);
  const [saved,    setSaved]      = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleSave = () => {
    if (!selected) return;
    startTransition(async () => {
      await logPeriod(toDateStr(today), selected);
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        setSelected(null);
        onClose();
      }, 800);
    });
  };

  return (
    <Modal open={open} onClose={onClose} title="Log Period" titleId="log-period-title">
      {/* Visible header */}
      <div className="px-6 pb-2 pt-2">
        <div className="flex justify-between items-center border-b border-gray-100 pb-3">
          <button
            onClick={onClose}
            className="text-sm text-muted hover:text-dark transition-colors"
            aria-label="Cancel and close"
          >
            Cancel
          </button>
          <h2 id="log-period-title" className="text-sm font-bold text-dark">Log Period</h2>
          <button
            onClick={handleSave}
            disabled={!selected || isPending}
            className="text-sm font-bold text-accent disabled:opacity-40"
            aria-label="Save period log"
          >
            {saved ? '✓ Saved' : 'Save'}
          </button>
        </div>
      </div>

      <div className="px-6 py-4">
        <p className="text-sm text-muted mb-4">
          Track your cycle — Day {cycleDay}
        </p>

        {/* Flow selector */}
        <fieldset>
          <legend className="text-sm font-semibold text-dark mb-3">How heavy is your flow?</legend>
          <div
            role="radiogroup"
            aria-labelledby="flow-legend"
            className="flex flex-wrap gap-2.5"
          >
            {FLOW_OPTIONS.map(opt => (
              <button
                key={opt.value}
                role="radio"
                aria-checked={selected === opt.value}
                onClick={() => setSelected(opt.value)}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-[1.5px] text-sm font-semibold transition-all duration-150"
                style={{
                  borderColor:     selected === opt.value ? phase.accent : '#e8e8e8',
                  backgroundColor: selected === opt.value ? `${phase.accent}22` : 'white',
                  color:           selected === opt.value ? phase.accent : '#888',
                }}
              >
                <span aria-hidden="true">{opt.emoji}</span>
                {opt.label}
              </button>
            ))}
          </div>
        </fieldset>

        <button
          onClick={handleSave}
          disabled={!selected || isPending}
          className="w-full mt-6 py-4 rounded-2xl text-base font-bold text-white border-0 disabled:opacity-40 transition-opacity hover:opacity-90"
          style={{ backgroundColor: phase.accent }}
        >
          {saved ? '✓ Saved!' : isPending ? 'Saving…' : 'Save'}
        </button>
      </div>
    </Modal>
  );
}
