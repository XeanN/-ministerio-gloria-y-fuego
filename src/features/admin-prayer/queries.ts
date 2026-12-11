// Consultas de base de datos para el seguimiento pastoral de peticiones de oración.
// Consume: db, schema (prayerRequests, prayerAssignments, prayerNotes, user) y types.ts.

import { asc, desc, eq, inArray, or } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { prayerAssignments, prayerNotes, prayerRequests, user } from "@/lib/db/schema";
import type {
  PrayerAssignmentItem,
  PrayerNoteItem,
  PrayerRequestCRMItem,
  PrayerStatus,
  PrayerSummaryCounts,
  TeamMemberOption,
} from "./types";

function normalizeStatus(raw: string): PrayerStatus {
  if (raw === "assigned" || raw === "in_progress" || raw === "closed") return raw;
  return "new";
}

export async function fetchPrayerCRMData(): Promise<{
  requests: PrayerRequestCRMItem[];
  team: TeamMemberOption[];
  counts: PrayerSummaryCounts;
}> {
  const db = getDb();

  const [rows, teamRows] = await Promise.all([
    db.select().from(prayerRequests).orderBy(desc(prayerRequests.createdAt)).limit(250),
    db
      .select({ id: user.id, name: user.name, role: user.role })
      .from(user)
      .where(or(eq(user.role, "intercessor"), eq(user.role, "admin")))
      .orderBy(asc(user.name)),
  ]);

  const requestIds = rows.map((row) => row.id);
  const assignmentsByReq = new Map<string, PrayerAssignmentItem[]>();
  const notesByReq = new Map<string, PrayerNoteItem[]>();

  if (requestIds.length > 0) {
    const [assignmentRows, noteRows] = await Promise.all([
      db
        .select({
          requestId: prayerAssignments.requestId,
          userId: prayerAssignments.userId,
          assignedAt: prayerAssignments.assignedAt,
          userName: user.name,
        })
        .from(prayerAssignments)
        .leftJoin(user, eq(prayerAssignments.userId, user.id))
        .where(inArray(prayerAssignments.requestId, requestIds))
        .orderBy(asc(prayerAssignments.assignedAt)),
      db
        .select({
          id: prayerNotes.id,
          requestId: prayerNotes.requestId,
          note: prayerNotes.note,
          createdAt: prayerNotes.createdAt,
          authorName: user.name,
        })
        .from(prayerNotes)
        .leftJoin(user, eq(prayerNotes.authorId, user.id))
        .where(inArray(prayerNotes.requestId, requestIds))
        .orderBy(asc(prayerNotes.createdAt)),
    ]);

    for (const a of assignmentRows) {
      const list = assignmentsByReq.get(a.requestId) ?? [];
      list.push({
        userId: a.userId,
        name: a.userName ?? "Equipo pastoral",
        assignedAt: a.assignedAt.toISOString(),
      });
      assignmentsByReq.set(a.requestId, list);
    }

    for (const n of noteRows) {
      const list = notesByReq.get(n.requestId) ?? [];
      list.push({
        id: n.id,
        requestId: n.requestId,
        authorName: n.authorName ?? "Equipo de oración",
        note: n.note,
        createdAt: n.createdAt.toISOString(),
      });
      notesByReq.set(n.requestId, list);
    }
  }

  const teamNameMap = new Map(teamRows.map((member) => [member.id, member.name]));

  const counts: PrayerSummaryCounts = {
    total: 0,
    archivedCount: 0,
    newCount: 0,
    assignedCount: 0,
    inProgressCount: 0,
    closedCount: 0,
  };

  const requests: PrayerRequestCRMItem[] = rows.map((row) => {
    const status = normalizeStatus(row.status);
    // Las archivadas no cuentan en los contadores de la bandeja.
    if (row.archivedAt) {
      counts.archivedCount += 1;
    } else {
      counts.total += 1;
      if (status === "new") counts.newCount += 1;
      if (status === "assigned") counts.assignedCount += 1;
      if (status === "in_progress") counts.inProgressCount += 1;
      if (status === "closed") counts.closedCount += 1;
    }

    return {
      id: row.id,
      name: row.name,
      contact: row.contact,
      request: row.request,
      status,
      assignedTo: row.assignedTo,
      assignedName: row.assignedTo ? (teamNameMap.get(row.assignedTo) ?? "Responsable") : null,
      assignments: assignmentsByReq.get(row.id) ?? [],
      notes: notesByReq.get(row.id) ?? [],
      archivedAt: row.archivedAt ? row.archivedAt.toISOString() : null,
      createdAt: row.createdAt.toISOString(),
      updatedAt: row.updatedAt.toISOString(),
    };
  });

  return {
    requests,
    team: teamRows,
    counts,
  };
}
