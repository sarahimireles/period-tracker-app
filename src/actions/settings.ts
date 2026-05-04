'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import type { AppSettings } from '@/types';

const DEFAULT_CYCLE_START = new Date('2024-01-01T12:00:00Z');

export async function getSettings(): Promise<AppSettings> {
  let settings = await prisma.settings.findUnique({ where: { id: 1 } });
  if (!settings) {
    settings = await prisma.settings.create({
      data: { id: 1, cycleStartDate: DEFAULT_CYCLE_START },
    });
  }
  return settings;
}

export async function upsertSettings(data: Partial<Omit<AppSettings, 'id'>>): Promise<void> {
  await prisma.settings.upsert({
    where:  { id: 1 },
    create: { id: 1, cycleStartDate: DEFAULT_CYCLE_START, ...data },
    update: data,
  });
  revalidatePath('/');
}
