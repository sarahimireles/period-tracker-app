'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import type { FlowLevel } from '@/types';

export async function getPeriodLogs(): Promise<string[]> {
  const logs = await prisma.periodLog.findMany({ select: { date: true } });
  return logs.map((l: { date: Date }) => l.date.toISOString().split('T')[0]);
}

export async function togglePeriodLog(dateStr: string, flow: FlowLevel): Promise<void> {
  const date = new Date(dateStr + 'T12:00:00Z');
  const existing = await prisma.periodLog.findUnique({ where: { date } });

  if (existing) {
    await prisma.periodLog.delete({ where: { date } });
  } else {
    await prisma.periodLog.create({ data: { date, flow } });
  }
  revalidatePath('/');
}

export async function logPeriod(dateStr: string, flow: FlowLevel): Promise<void> {
  const date = new Date(dateStr + 'T12:00:00Z');
  await prisma.periodLog.upsert({
    where:  { date },
    create: { date, flow },
    update: { flow },
  });
  revalidatePath('/');
}
