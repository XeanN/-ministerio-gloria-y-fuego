// Tipos y utilidades de actividades públicas: categoría, fechas en hora de Lima, archivo .ics y Google Calendar.
// Sin dependencias externas. Usado por: ActivitiesArchive.tsx y ActivityCard.tsx.

export type PublicEventItem = {
  id: string;
  title: string;
  description: string | null;
  location: string | null;
  startsAt: string;
  endsAt: string | null;
  imageUrl: string | null;
};

export type EventCategory = "Todos" | "General" | "Familias" | "Jóvenes" | "Oración";
export const categories: readonly EventCategory[] = ["Todos", "General", "Familias", "Jóvenes", "Oración"];

export function getCategory(item: PublicEventItem): Exclude<EventCategory, "Todos"> {
  const text = `${item.title} ${item.description ?? ""}`.toLocaleLowerCase("es-PE");
  if (/oraci|interces|clamor|vigilia|ayuno/.test(text)) return "Oración";
  if (/joven|adolesc|universitari/.test(text)) return "Jóvenes";
  if (/famil|padres|niñ|hogar/.test(text)) return "Familias";
  return "General";
}

function formatIcsDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

export function downloadIcsEvent(item: PublicEventItem) {
  const start = new Date(item.startsAt);
  const end = item.endsAt ? new Date(item.endsAt) : new Date(start.getTime() + 90 * 60 * 1000);
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ministerio Gloria y Fuego//Agenda//ES",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${item.id}@gloriayfuego.pe`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(start)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:${escapeIcsText(item.title)}`,
    `DESCRIPTION:${escapeIcsText(item.description ?? "Encuentro del Ministerio Gloria y Fuego.")}`,
    item.location ? `LOCATION:${escapeIcsText(item.location)}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ]
    .filter(Boolean)
    .join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "actividad"}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function calendarHref(item: PublicEventItem) {
  const start = new Date(item.startsAt);
  const end = item.endsAt ? new Date(item.endsAt) : new Date(start.getTime() + 60 * 60 * 1000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: item.title,
    dates: `${formatIcsDate(start)}/${formatIcsDate(end)}`,
    details: item.description ?? "Encuentro del Ministerio Gloria y Fuego.",
  });
  if (item.location) params.set("location", item.location);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function formatEventDate(value: string) {
  const date = new Date(value);
  return {
    day: new Intl.DateTimeFormat("es-PE", { day: "2-digit", timeZone: "America/Lima" }).format(date),
    month: new Intl.DateTimeFormat("es-PE", { month: "short", timeZone: "America/Lima" }).format(date).replace(".", ""),
    full: new Intl.DateTimeFormat("es-PE", {
      weekday: "long",
      day: "numeric",
      month: "long",
      hour: "numeric",
      minute: "2-digit",
      timeZone: "America/Lima",
    }).format(date),
  };
}
