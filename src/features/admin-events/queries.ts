// Consultas de actividades y sus listas de asistentes, primeras visitas y servidores.
// Consume: db, schema (events, eventParticipants) y types.ts.

import { and, asc, desc, eq, ilike, inArray } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { eventParticipants, events } from "@/lib/db/schema";
import {
  summarizeParticipants,
  type EventParticipantItem,
  type EventWithRoster,
  type ParticipantRoleType,
} from "./types";

function normalizeRoleType(raw: string): ParticipantRoleType {
  if (raw === "primera_visita" || raw === "servidor") return raw;
  return "asistente";
}

export async function fetchEventsWithRoster(
  q?: string,
  statusFilter?: string,
): Promise<EventWithRoster[]> {
  const db = getDb();
  const queryText = q?.trim() ?? "";
  const status = statusFilter ?? "all";

  const where = and(
    queryText ? ilike(events.title, `%${queryText}%`) : undefined,
    status !== "all" ? eq(events.status, status) : undefined,
  );

  const eventRows = await db
    .select({
      id: events.id,
      title: events.title,
      slug: events.slug,
      status: events.status,
      location: events.location,
      startsAt: events.startsAt,
    })
    .from(events)
    .where(where)
    .orderBy(desc(events.startsAt))
    .limit(50);

  if (eventRows.length === 0) return [];

  const participantRows = await db
    .select()
    .from(eventParticipants)
    .where(inArray(eventParticipants.eventId, eventRows.map((e) => e.id)))
    .orderBy(asc(eventParticipants.createdAt));

  const byEvent = new Map<string, EventParticipantItem[]>();
  for (const row of participantRows) {
    const list = byEvent.get(row.eventId) ?? [];
    list.push({
      id: row.id,
      eventId: row.eventId,
      name: row.name,
      phone: row.phone,
      roleType: normalizeRoleType(row.roleType),
      serviceArea: row.serviceArea,
      confirmed: row.confirmed,
      notes: row.notes,
      createdAt: row.createdAt.toISOString(),
    });
    byEvent.set(row.eventId, list);
  }

  return eventRows.map((ev) => {
    const participants = byEvent.get(ev.id) ?? [];
    return {
      id: ev.id,
      title: ev.title,
      slug: ev.slug,
      status: ev.status ?? "draft",
      location: ev.location,
      startsAt: ev.startsAt.toISOString(),
      participants,
      counts: summarizeParticipants(participants),
    };
  });
}
