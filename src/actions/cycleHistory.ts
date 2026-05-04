'use server';

import { prisma } from '@/lib/prisma';
import type { CycleHistoryEntry } from '@/types';

export async function getCycleHistory(): Promise<CycleHistoryEntry[]> {
  return prisma.cycleHistory.findMany({ orderBy: { startDate: 'desc' } });
}
