'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { MEDICATION_PALETTE, MEDICATION_ICONS } from '@/constants/symptoms';
import type { MedicationData } from '@/types';

export async function getMedications(dateStr: string): Promise<MedicationData[]> {
  const date = new Date(dateStr + 'T12:00:00Z');
  const meds = await prisma.medication.findMany({
    orderBy: { sortOrder: 'asc' },
    include: {
      takenLog: {
        where: { date },
      },
    },
  });
  type MedRow = {
    id: number; name: string; time: string; reminder: boolean;
    color: string; icon: string; sortOrder: number;
    takenLog: unknown[];
  };
  return (meds as MedRow[]).map(m => ({
    id:         m.id,
    name:       m.name,
    time:       m.time,
    reminder:   m.reminder,
    color:      m.color,
    icon:       m.icon,
    sortOrder:  m.sortOrder,
    takenToday: m.takenLog.length > 0,
  }));
}

export async function addMedication(name: string, time: string): Promise<void> {
  const count = await prisma.medication.count();
  const idx = count % MEDICATION_PALETTE.length;
  await prisma.medication.create({
    data: {
      name,
      time,
      color:     MEDICATION_PALETTE[idx],
      icon:      MEDICATION_ICONS[idx],
      sortOrder: count,
    },
  });
  revalidatePath('/');
}

export async function removeMedication(id: number): Promise<void> {
  await prisma.medication.delete({ where: { id } });
  revalidatePath('/');
}

export async function toggleMedicationTaken(id: number, dateStr: string): Promise<void> {
  const date = new Date(dateStr + 'T12:00:00Z');
  const existing = await prisma.medicationTaken.findUnique({
    where: { medicationId_date: { medicationId: id, date } },
  });
  if (existing) {
    await prisma.medicationTaken.delete({
      where: { medicationId_date: { medicationId: id, date } },
    });
  } else {
    await prisma.medicationTaken.create({ data: { medicationId: id, date } });
  }
  revalidatePath('/');
}

export async function toggleMedicationReminder(id: number): Promise<void> {
  const med = await prisma.medication.findUnique({ where: { id } });
  if (!med) return;
  await prisma.medication.update({
    where: { id },
    data:  { reminder: !med.reminder },
  });
  revalidatePath('/');
}
