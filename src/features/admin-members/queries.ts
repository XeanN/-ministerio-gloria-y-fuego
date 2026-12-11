// Consultas del directorio de miembros: listado, contadores por etapa y alertas de cumpleaños.
// Consume: db, schema (members) y types.ts. Usado por: app/admin/(panel)/miembros/page.tsx y actions.ts.

import "server-only";
import { asc } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { members } from "@/lib/db/schema";
import {
  daysUntilBirthday,
  limaToday,
  normalizeStage,
  SPIRITUAL_STAGES,
  type BirthdayAlert,
  type MemberCounts,
  type MemberItem,
} from "./types";

type MemberRow = typeof members.$inferSelect;

export function toMemberItem(row: MemberRow): MemberItem {
  return {
    id: row.id,
    fullName: row.fullName,
    phone: row.phone,
    email: row.email,
    district: row.district,
    birthDate: row.birthDate,
    spiritualStage: normalizeStage(row.spiritualStage),
    baptized: row.baptized,
    ministryGroup: row.ministryGroup,
    familyNotes: row.familyNotes,
    pastoralNotes: row.pastoralNotes,
    active: row.active,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function fetchMembersData(): Promise<{
  members: MemberItem[];
  counts: MemberCounts;
  birthdaysThisMonth: BirthdayAlert[];
  birthdaysThisWeek: BirthdayAlert[];
}> {
  const rows = await getDb().select().from(members).orderBy(asc(members.fullName)).limit(1000);
  const items = rows.map(toMemberItem);

  const counts = Object.fromEntries(SPIRITUAL_STAGES.map((stage) => [stage, 0])) as MemberCounts;
  // Contadores y cumpleaños consideran solo fichas activas.
  const activeItems = items.filter((item) => item.active);
  counts.total = activeItems.length;
  for (const item of activeItems) counts[item.spiritualStage] += 1;

  const today = limaToday();
  const birthdaysThisMonth: BirthdayAlert[] = [];
  const birthdaysThisWeek: BirthdayAlert[] = [];

  for (const item of activeItems) {
    if (!item.birthDate) continue;
    const daysUntil = daysUntilBirthday(item.birthDate, today);
    if (daysUntil === null) continue;
    const [, month, day] = item.birthDate.split("-").map(Number);
    const alert: BirthdayAlert = { id: item.id, fullName: item.fullName, day, daysUntil };
    if (month === today.month) birthdaysThisMonth.push(alert);
    if (daysUntil <= 6) birthdaysThisWeek.push(alert);
  }

  birthdaysThisMonth.sort((a, b) => a.day - b.day);
  birthdaysThisWeek.sort((a, b) => a.daysUntil - b.daysUntil);

  return { members: items, counts, birthdaysThisMonth, birthdaysThisWeek };
}
