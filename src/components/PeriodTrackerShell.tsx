'use client';

import { useState, useEffect } from 'react';
import { AppNav } from './AppNav';
import { HomeScreen } from './screens/HomeScreen';
import { CalendarScreen } from './screens/CalendarScreen';
import { StatsScreen } from './screens/StatsScreen';
import { HealthScreen } from './screens/HealthScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { LogPeriodModal } from './modals/LogPeriodModal';
import { LogSymptomModal } from './modals/LogSymptomModal';
import { getPhaseForDay, computeCycleDay } from '@/lib/cycle';
import type { AppSettings, MedicationData, CycleHistoryEntry, DailyLogData, TabId } from '@/types';

interface SymptomCount { name: string; count: number; }

interface PeriodTrackerShellProps {
  settings:      AppSettings;
  loggedDates:   string[];
  medications:   MedicationData[];
  cycleHistory:  CycleHistoryEntry[];
  topSymptoms:   SymptomCount[];
  todayDailyLog: DailyLogData;
}

export function PeriodTrackerShell({
  settings,
  loggedDates,
  medications,
  cycleHistory,
  topSymptoms,
  todayDailyLog,
}: PeriodTrackerShellProps) {
  const [activeTab,       setActiveTab]       = useState<TabId>('home');
  const [showLogPeriod,   setShowLogPeriod]   = useState(false);
  const [showLogSymptom,  setShowLogSymptom]  = useState(false);

  const today    = new Date();
  const cycleDay = computeCycleDay(today, new Date(settings.cycleStartDate), settings.cycleLength);
  const phase    = getPhaseForDay(cycleDay);

  // Set phase-aware CSS tokens on the root element
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--phase-accent', phase.accent);
    root.style.setProperty('--phase-bg',     phase.bg);
    root.style.setProperty('--phase-blob',   phase.blob);
  }, [phase.accent, phase.bg, phase.blob]);

  const bgColor = activeTab === 'home' ? phase.bg : '#fdf9f4';

  return (
    <div
      id="app-shell"
      className="relative w-full h-full flex flex-col lg:flex-row overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: bgColor }}
    >
      {/* Decorative blobs — home only, mobile/tablet only */}
      {activeTab === 'home' && (
        <div aria-hidden="true" className="lg:hidden">
          <div
            className="absolute -top-10 -right-8 w-36 h-36 rounded-full opacity-40 pointer-events-none"
            style={{ backgroundColor: phase.blob }}
          />
          <div
            className="absolute bottom-20 -left-10 w-24 h-24 rounded-full opacity-30 pointer-events-none"
            style={{ backgroundColor: phase.blob }}
          />
        </div>
      )}

      {/* Live region for screen readers */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {phase.name}, day {cycleDay}
      </div>

      {/* Sidebar nav — desktop only */}
      <AppNav
        variant="sidebar"
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onLogSymptom={() => setShowLogSymptom(true)}
        phase={phase}
      />

      {/* Main content column */}
      <div className="flex-1 flex flex-col overflow-hidden relative z-[1] lg:bg-[#fdf9f4]">
        {activeTab === 'home' && (
          <HomeScreen
            phase={phase}
            cycleDay={cycleDay}
            settings={settings}
            today={today}
            onLogPeriod={() => setShowLogPeriod(true)}
          />
        )}
        {activeTab === 'calendar' && (
          <CalendarScreen
            phase={phase}
            settings={settings}
            today={today}
            loggedDates={loggedDates}
            onLogPeriod={() => setShowLogPeriod(true)}
          />
        )}
        {activeTab === 'stats' && (
          <StatsScreen
            phase={phase}
            cycleDay={cycleDay}
            settings={settings}
            cycleHistory={cycleHistory}
            topSymptoms={topSymptoms}
          />
        )}
        {activeTab === 'health' && (
          <HealthScreen
            phase={phase}
            cycleDay={cycleDay}
            medications={medications}
            today={today}
          />
        )}
        {activeTab === 'settings' && (
          <SettingsScreen settings={settings} phase={phase} />
        )}

        {/* Bottom nav — mobile + tablet only */}
        <AppNav
          variant="bottom"
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onLogSymptom={() => setShowLogSymptom(true)}
          phase={phase}
        />
      </div>

      {/* Modals */}
      <LogPeriodModal
        open={showLogPeriod}
        onClose={() => setShowLogPeriod(false)}
        phase={phase}
        today={today}
        cycleDay={cycleDay}
      />
      <LogSymptomModal
        open={showLogSymptom}
        onClose={() => setShowLogSymptom(false)}
        phase={phase}
        today={today}
        initialData={todayDailyLog}
      />
    </div>
  );
}
