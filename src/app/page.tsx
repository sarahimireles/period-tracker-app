export const dynamic = 'force-dynamic';

import { getSettings } from '@/actions/settings';
import { getPeriodLogs } from '@/actions/periodLogs';
import { getDailyLog, getSymptomSummary } from '@/actions/dailyLogs';
import { getMedications } from '@/actions/medications';
import { getCycleHistory } from '@/actions/cycleHistory';
import { PeriodTrackerShell } from '@/components/PeriodTrackerShell';
import { toDateStr } from '@/lib/cycle';

export default async function Page() {
  const today    = new Date();
  const todayStr = toDateStr(today);

  const [settings, loggedDates, todayDailyLog, topSymptoms, medications, cycleHistory] =
    await Promise.all([
      getSettings(),
      getPeriodLogs(),
      getDailyLog(todayStr),
      getSymptomSummary(),
      getMedications(todayStr),
      getCycleHistory(),
    ]);

  return (
    <main
      className="w-full h-[100dvh] sm:w-[430px] sm:h-[100dvh] sm:max-h-[900px] sm:rounded-3xl overflow-hidden sm:shadow-[0_32px_80px_rgba(0,0,0,0.22),0_0_0_1px_rgba(0,0,0,0.08)]"
      id="main-content"
    >
      <PeriodTrackerShell
        settings={settings}
        loggedDates={loggedDates}
        medications={medications}
        cycleHistory={cycleHistory}
        topSymptoms={topSymptoms}
        todayDailyLog={todayDailyLog}
      />
    </main>
  );
}
