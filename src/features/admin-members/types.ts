// Tipos, etapas espirituales, grupos ministeriales y helpers puros del directorio de miembros.
// Sin dependencias internas. Usado por: queries.ts, actions.ts y todos los componentes de admin-members.

export const SPIRITUAL_STAGES = ["primera_visita", "nuevo_creyente", "miembro_activo", "servidor"] as const;
export type SpiritualStage = (typeof SPIRITUAL_STAGES)[number];

export const MINISTRY_GROUPS = ["General", "Familias", "Jóvenes", "Niños", "Intercesión", "Alabanza"] as const;
export type MinistryGroup = (typeof MINISTRY_GROUPS)[number];

export const STAGE_META: Record<SpiritualStage, { label: string; badgeClass: string }> = {
  primera_visita: { label: "Primera visita", badgeClass: "bg-[#C88A36]/15 text-[#8A5A19]" },
  nuevo_creyente: { label: "Nuevo creyente", badgeClass: "bg-[#EEF3F0] text-[#385448]" },
  miembro_activo: { label: "Miembro activo", badgeClass: "bg-sage text-calm-dark" },
  servidor: { label: "Servidor", badgeClass: "bg-[#1B365D]/12 text-[#1B365D]" },
};

export type MemberItem = {
  id: string;
  fullName: string;
  phone: string | null;
  email: string | null;
  district: string | null;
  /** Fecha en formato YYYY-MM-DD (sin zona horaria). */
  birthDate: string | null;
  spiritualStage: SpiritualStage;
  baptized: boolean;
  ministryGroup: string;
  familyNotes: string | null;
  pastoralNotes: string | null;
  /** false = ficha desactivada (se conserva el historial). */
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

/** Datos editables de una ficha, tal como los envía el formulario. */
export type MemberFormInput = {
  id?: string;
  fullName: string;
  phone: string;
  email: string;
  district: string;
  birthDate: string;
  spiritualStage: SpiritualStage;
  baptized: boolean;
  ministryGroup: string;
  familyNotes: string;
  pastoralNotes: string;
};

export type MemberCounts = Record<SpiritualStage, number> & { total: number };

export type BirthdayAlert = {
  id: string;
  fullName: string;
  /** Día del mes del cumpleaños. */
  day: number;
  /** Días que faltan (0 = hoy). */
  daysUntil: number;
};

export type MemberActionResult =
  | { ok: true; item: MemberItem }
  | { ok: false; error: string };

export type ActiveFilter = "active" | "inactive" | "all";

export type SimpleActionResult = { ok: true } | { ok: false; error: string };

export type QuickSaveResult =
  | { ok: true; created: boolean; fullName: string }
  | { ok: false; error: string };

/** Enlace al directorio filtrado por nombre, para abrir la ficha en un clic. */
export function memberSearchHref(fullName: string): string {
  return `/admin/miembros?q=${encodeURIComponent(fullName)}`;
}

export function normalizeStage(raw: string): SpiritualStage {
  return (SPIRITUAL_STAGES as readonly string[]).includes(raw) ? (raw as SpiritualStage) : "primera_visita";
}

/** Últimos 9 dígitos del teléfono: clave para detectar duplicados (+51 opcional). */
export function phoneKey(phone: string | null | undefined): string | null {
  const digits = (phone ?? "").replace(/\D/g, "");
  return digits.length >= 9 ? digits.slice(-9) : null;
}

export function memberWhatsAppHref(phone: string | null, fullName: string): string | null {
  const digits = (phone ?? "").replace(/\D/g, "");
  if (digits.length < 9 || digits.length > 15) return null;
  const international = digits.length === 9 && digits.startsWith("9") ? `51${digits}` : digits;
  const firstName = fullName.trim().split(/\s+/)[0] ?? "";
  const greeting = `Hola ${firstName}, te saludamos del Ministerio Gloria y Fuego. Queremos saber cómo estás.`;
  return `https://wa.me/${international}?text=${encodeURIComponent(greeting)}`;
}

/** Fecha de hoy en Lima como { year, month (1-12), day }. */
export function limaToday(now: Date = new Date()): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Lima", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { year: get("year"), month: get("month"), day: get("day") };
}

/** Días hasta el próximo cumpleaños (0 = hoy). Un 29/02 se celebra el 28/02 en años no bisiestos. */
export function daysUntilBirthday(birthDate: string, today = limaToday()): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDate);
  if (!match) return null;
  const month = Number(match[2]);
  const day = Number(match[3]);
  const todayUtc = Date.UTC(today.year, today.month - 1, today.day);
  const nextFor = (year: number) => {
    const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    const safeDay = month === 2 && day === 29 && !isLeap ? 28 : day;
    return Date.UTC(year, month - 1, safeDay);
  };
  let next = nextFor(today.year);
  if (next < todayUtc) next = nextFor(today.year + 1);
  return Math.round((next - todayUtc) / 86_400_000);
}

export function formatBirthday(birthDate: string): string {
  const [, month, day] = birthDate.split("-").map(Number);
  const monthName = new Date(Date.UTC(2000, month - 1, 1)).toLocaleString("es-PE", { month: "long", timeZone: "UTC" });
  return `${day} de ${monthName}`;
}
