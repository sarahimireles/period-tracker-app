'use client';

import { useState, useTransition } from 'react';
import { Card } from '@/components/ui';
import { upsertSettings } from '@/actions/settings';
import { toDateStr } from '@/lib/cycle';
import type { AppSettings } from '@/types';

interface SettingsScreenProps {
  settings: AppSettings;
  phase:    { accent: string };
}

export function SettingsScreen({ settings, phase }: SettingsScreenProps) {
  const [name,        setName]        = useState(settings.name);
  const [cycleLength, setCycleLength] = useState(String(settings.cycleLength));
  const [periodLength, setPeriodLength] = useState(String(settings.periodLength));
  const [startDate,   setStartDate]   = useState(toDateStr(new Date(settings.cycleStartDate)));
  const [saved,       setSaved]       = useState(false);
  const [isPending,   startTransition] = useTransition();

  const handleSave = () => {
    startTransition(async () => {
      await upsertSettings({
        name:          name.trim() || 'User',
        cycleLength:   Math.max(21, Math.min(45, parseInt(cycleLength) || 28)),
        periodLength:  Math.max(1,  Math.min(10, parseInt(periodLength) || 5)),
        cycleStartDate: new Date(startDate + 'T12:00:00Z'),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    });
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 lg:pb-8 bg-off-white w-full lg:max-w-2xl lg:mx-auto" id="main-content">
      <header className="px-5 pt-5 pb-2">
        <h1 className="text-2xl font-bold text-dark">
          Settings <em className="font-serif not-italic" style={{ color: phase.accent }}>& Preferences</em>
        </h1>
        <p className="text-sm text-muted mt-0.5">Personalise your tracker</p>
      </header>

      <form
        onSubmit={e => { e.preventDefault(); handleSave(); }}
        aria-label="Tracker settings"
        className="px-5 pt-2 flex flex-col gap-4"
      >
        {/* Name */}
        <Card className="p-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted mb-4">Profile</h2>
          <div>
            <label htmlFor="settings-name" className="block text-sm font-semibold text-dark mb-1.5">
              Your name
            </label>
            <input
              id="settings-name"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full rounded-xl px-4 py-2.5 text-sm border-[1.5px] border-gray-200 outline-none focus:border-accent transition-colors"
              aria-describedby="settings-name-hint"
            />
            <p id="settings-name-hint" className="text-[11px] text-muted mt-1">
              Shown in the greeting on the home screen
            </p>
          </div>
        </Card>

        {/* Cycle settings */}
        <Card className="p-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted mb-4">Cycle</h2>
          <div className="space-y-4">
            <div>
              <label htmlFor="settings-cycle-start" className="block text-sm font-semibold text-dark mb-1.5">
                Cycle start date
              </label>
              <input
                id="settings-cycle-start"
                type="date"
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                className="w-full rounded-xl px-4 py-2.5 text-sm border-[1.5px] border-gray-200 outline-none focus:border-accent transition-colors"
                aria-describedby="settings-start-hint"
              />
              <p id="settings-start-hint" className="text-[11px] text-muted mt-1">
                The first day of your most recent period
              </p>
            </div>

            <div>
              <label htmlFor="settings-cycle-length" className="block text-sm font-semibold text-dark mb-1.5">
                Cycle length (days)
              </label>
              <input
                id="settings-cycle-length"
                type="number"
                min="21"
                max="45"
                value={cycleLength}
                onChange={e => setCycleLength(e.target.value)}
                className="w-full rounded-xl px-4 py-2.5 text-sm border-[1.5px] border-gray-200 outline-none focus:border-accent transition-colors"
                aria-describedby="settings-cycle-hint"
              />
              <p id="settings-cycle-hint" className="text-[11px] text-muted mt-1">
                Typical range: 21–45 days. Average is 28.
              </p>
            </div>

            <div>
              <label htmlFor="settings-period-length" className="block text-sm font-semibold text-dark mb-1.5">
                Period length (days)
              </label>
              <input
                id="settings-period-length"
                type="number"
                min="1"
                max="10"
                value={periodLength}
                onChange={e => setPeriodLength(e.target.value)}
                className="w-full rounded-xl px-4 py-2.5 text-sm border-[1.5px] border-gray-200 outline-none focus:border-accent transition-colors"
                aria-describedby="settings-period-hint"
              />
              <p id="settings-period-hint" className="text-[11px] text-muted mt-1">
                How many days your period typically lasts
              </p>
            </div>
          </div>
        </Card>

        {/* Save */}
        <button
          type="submit"
          disabled={isPending}
          className="w-full py-4 rounded-2xl text-base font-bold text-white border-0 disabled:opacity-50 transition-opacity hover:opacity-90"
          style={{ backgroundColor: phase.accent }}
          aria-live="polite"
        >
          {isPending ? 'Saving…' : saved ? '✓ Saved!' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}
