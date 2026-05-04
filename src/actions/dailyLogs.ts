'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import type { DailyLogData } from '@/types';

export async function getDailyLog(dateStr: string): Promise<DailyLogData> {
  const date = new Date(dateStr + 'T12:00:00Z');
  const log = await prisma.dailyLog.findUnique({ where: { date } });
  if (!log) {
    return { symptoms: {}, moods: [], lifestyle: {}, notes: '' };
  }
  return {
    symptoms:  log.symptoms as DailyLogData['symptoms'],
    moods:     log.moods,
    lifestyle: log.lifestyle as DailyLogData['lifestyle'],
    notes:     log.notes,
  };
}

export async function upsertDailyLog(dateStr: string, data: Partial<DailyLogData>): Promise<void> {
  const date = new Date(dateStr + 'T12:00:00Z');
  await prisma.dailyLog.upsert({
    where:  { date },
    create: {
      date,
      symptoms:  data.symptoms  ?? {},
      moods:     data.moods     ?? [],
      lifestyle: data.lifestyle ?? {},
      notes:     data.notes     ?? '',
    },
    update: data,
  });
  revalidatePath('/');
}

export async function getSymptomSummary(): Promise<Array<{ name: string; count: number }>> {
  const logs = await prisma.dailyLog.findMany({ select: { symptoms: true } });
  const counts: Record<string, number> = {};
  for (const log of logs) {
    const symptoms = log.symptoms as Record<string, number | null>;
    for (const [name, val] of Object.entries(symptoms)) {
      if (val !== null && val !== undefined) {
        counts[name] = (counts[name] ?? 0) + 1;
      }
    }
  }
  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
}
