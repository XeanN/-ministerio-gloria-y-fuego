// Tipos, etiquetas de estado y helpers puros para el CRM pastoral de peticiones.
// Usado por: queries.ts, actions.ts, FiltersBar.tsx, PrayerCard.tsx, PrayerCRM.tsx.

export type PrayerStatus = "new" | "assigned" | "in_progress" | "closed";

export type TeamMemberOption = {
  id: string;
  name: string;
  role: string;
};

export type PrayerAssignmentItem = {
  userId: string;
  name: string;
  assignedAt: string;
};

export type PrayerNoteItem = {
  id: string;
  requestId: string;
  authorName: string;
  note: string;
  createdAt: string;
};

export type PrayerRequestCRMItem = {
  id: string;
  name: string | null;
  contact: string | null;
  request: string;
  status: PrayerStatus;
  assignedTo: string | null;
  assignedName: string | null;
  assignments: PrayerAssignmentItem[];
  notes: PrayerNoteItem[];
  /** Fecha de archivo (spam, pruebas o caso cerrado); null = visible en la bandeja. */
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type PrayerSummaryCounts = {
  /** Peticiones no archivadas. */
  total: number;
  archivedCount: number;
  newCount: number;
  assignedCount: number;
  inProgressCount: number;
  closedCount: number;
};

export const PRAYER_STATUS_META: Record<
  PrayerStatus,
  { label: string; badgeClass: string }
> = {
  new: { label: "Nueva", badgeClass: "bg-[#C88A36]/15 text-[#8A5A19]" },
  assigned: { label: "Asignada", badgeClass: "bg-[#1B365D]/12 text-[#1B365D]" },
  in_progress: { label: "En seguimiento", badgeClass: "bg-[#4A6B5D]/15 text-[#385448]" },
  closed: { label: "Cerrada", badgeClass: "bg-[#F2EFE9] text-[#525B56]" },
};

export function extractWhatsAppHref(contact: string | null, name: string | null): string | null {
  if (!contact) return null;
  // Evita confundir correos sin dígitos telefónicos.
  if (contact.includes("@") && !/\d{8,}/.test(contact)) return null;
  const digits = contact.replace(/\D/g, "");
  if (digits.length < 9 || digits.length > 15) return null;
  const phone = digits.length === 9 && digits.startsWith("9") ? `51${digits}` : digits;
  const greeting = name
    ? `Hola ${name}, te saludamos del equipo de oración del Ministerio Gloria y Fuego. Queremos acompañarte por tu petición:`
    : "Hola, te saludamos del equipo de oración del Ministerio Gloria y Fuego. Queremos acompañarte por tu petición:";
  return `https://wa.me/${phone}?text=${encodeURIComponent(greeting)}`;
}
