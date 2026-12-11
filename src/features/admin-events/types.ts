// Tipos, roles de participación y áreas de servicio para asistencia en actividades.
// Usado por: queries.ts, actions.ts, RosterFiltersBar.tsx, EventRosterCard.tsx, EventsRosterSection.tsx.

export type ParticipantRoleType = "asistente" | "primera_visita" | "servidor";

export const SERVICE_AREAS = [
  "General",
  "Acogida",
  "Multimedia",
  "Intercesión",
  "Alabanza",
  "Niños",
  "Logística",
] as const;

export const ROLE_TYPE_META: Record<
  ParticipantRoleType,
  { label: string; badgeClass: string }
> = {
  asistente: { label: "Asistente", badgeClass: "bg-[#EEF3F0] text-[#385448]" },
  primera_visita: { label: "Primera visita", badgeClass: "bg-[#C88A36]/15 text-[#8A5A19]" },
  servidor: { label: "Servidor", badgeClass: "bg-[#1B365D]/12 text-[#1B365D]" },
};

export type EventParticipantItem = {
  id: string;
  eventId: string;
  name: string;
  phone: string | null;
  roleType: ParticipantRoleType;
  serviceArea: string | null;
  confirmed: boolean;
  notes: string | null;
  createdAt: string;
};

export type EventRosterSummary = {
  total: number;
  asistentes: number;
  primerasVisitas: number;
  servidores: number;
  confirmados: number;
};

export type EventWithRoster = {
  id: string;
  title: string;
  slug: string;
  status: string;
  location: string | null;
  startsAt: string;
  participants: EventParticipantItem[];
  counts: EventRosterSummary;
};

export function summarizeParticipants(list: EventParticipantItem[]): EventRosterSummary {
  const counts: EventRosterSummary = {
    total: list.length,
    asistentes: 0,
    primerasVisitas: 0,
    servidores: 0,
    confirmados: 0,
  };
  for (const p of list) {
    if (p.roleType === "asistente") counts.asistentes += 1;
    else if (p.roleType === "primera_visita") counts.primerasVisitas += 1;
    else if (p.roleType === "servidor") counts.servidores += 1;
    if (p.confirmed) counts.confirmados += 1;
  }
  return counts;
}

export function participantWhatsAppHref(phone: string | null, eventTitle: string): string | null {
  if (!phone) return null;
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 9 || digits.length > 15) return null;
  const normalized = digits.length === 9 && digits.startsWith("9") ? `51${digits}` : digits;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(
    `Hola, te saludamos del Ministerio Gloria y Fuego respecto a la actividad "${eventTitle}".`,
  )}`;
}
