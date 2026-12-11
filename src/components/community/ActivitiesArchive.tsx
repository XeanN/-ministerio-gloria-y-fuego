"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CalendarDays, Clock3, Download, MapPin, MessageCircle } from "lucide-react";
import { ExpandableText } from "@/components/ui/expandable-text";
import { EventCoverImage } from "./EventCoverImage";

export type PublicEventItem = {
  id: string;
  title: string;
  description: string | null;
  location: string | null;
  startsAt: string;
  endsAt: string | null;
  imageUrl: string | null;
};

type EventCategory = "Todos" | "General" | "Familias" | "Jóvenes" | "Oración";
const categories: readonly EventCategory[] = ["Todos", "General", "Familias", "Jóvenes", "Oración"];

function getCategory(item: PublicEventItem): Exclude<EventCategory, "Todos"> {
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

function downloadIcsEvent(item: PublicEventItem) {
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

function calendarHref(item: PublicEventItem) {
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

function formatEventDate(value: string) {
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

function nextSundayEvent(address: string | null): PublicEventItem {
  const now = new Date();
  const limaNow = new Date(now.toLocaleString("en-US", { timeZone: "America/Lima" }));
  const daysUntilSunday = (7 - limaNow.getDay()) % 7;
  const target = new Date(limaNow);
  target.setDate(limaNow.getDate() + (daysUntilSunday === 0 && limaNow.getHours() >= 13 ? 7 : daysUntilSunday));
  const y = target.getFullYear();
  const m = String(target.getMonth() + 1).padStart(2, "0");
  const d = String(target.getDate()).padStart(2, "0");

  return {
    id: `culto-dominical-${y}-${m}-${d}`,
    title: "Culto Dominical — Ministerio Gloria y Fuego",
    description:
      "Reunión presencial de alabanza, oración y enseñanza bíblica para toda la familia. La oración es gratuita.",
    location: address ?? "Av. Samuel Alcázar 348, Rímac, Lima, Perú",
    startsAt: `${y}-${m}-${d}T09:00:00-05:00`,
    endsAt: `${y}-${m}-${d}T13:00:00-05:00`,
    imageUrl: null,
  };
}

export function ActivitiesArchive({
  events,
  whatsappNumber,
  address,
}: {
  events: PublicEventItem[];
  whatsappNumber: string | null;
  address?: string | null;
}) {
  const [activeCategory, setActiveCategory] = useState<EventCategory>("Todos");
  const visibleEvents = useMemo(
    () => events.filter((item) => activeCategory === "Todos" || getCategory(item) === activeCategory),
    [events, activeCategory],
  );

  const sundayItem = useMemo(() => nextSundayEvent(address ?? null), [address]);

  if (events.length === 0) {
    return (
      <div className="rounded-3xl border border-[#1B365D]/10 bg-[#EEF3F0] p-7 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] sm:p-9">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#4A6B5D]">
          <CalendarDays className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-serif text-2xl font-semibold text-[#1B365D]">Nos encontramos cada domingo</h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[#525B56]">
          Acompáñanos en el culto presencial en Av. Samuel Alcázar 348, Rímac, o en la transmisión en vivo. Puedes guardar el próximo domingo directo en tu calendario.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => downloadIcsEvent(sundayItem)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#4A6B5D] px-5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
          >
            <Download className="size-4" aria-hidden="true" />
            Descargar calendario (.ics)
          </button>
          <a
            href={calendarHref(sundayItem)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1B365D] px-5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
          >
            <CalendarDays className="size-4 text-[#C88A36]" aria-hidden="true" />
            Google Calendar
          </a>
          <Link
            href="/contacto"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#FAF8F5] px-5 text-sm font-semibold text-[#1B365D] transition hover:bg-[#F2EFE9]"
          >
            Ver ubicación y horarios
          </Link>
          {whatsappNumber && (
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hola, quisiera consultar sobre el Culto Dominical del Ministerio Gloria y Fuego.",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#FAF8F5] px-5 text-sm font-semibold text-[#1B365D] transition hover:bg-[#F2EFE9]"
            >
              <MessageCircle className="size-4 text-[#4A6B5D]" aria-hidden="true" />
              Consultar por WhatsApp
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div role="tablist" aria-label="Filtrar eventos por categoría" className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const active = category === activeCategory;
          const count =
            category === "Todos" ? events.length : events.filter((item) => getCategory(item) === category).length;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(category)}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-semibold transition ${
                active
                  ? "bg-[#1B365D] text-[#FAF8F5] shadow-sm"
                  : "border border-[#1B365D]/12 bg-[#FAF8F5] text-[#525B56] hover:bg-[#EEF3F0] hover:text-[#1B365D]"
              }`}
            >
              <span>{category}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  active ? "bg-[#FAF8F5]/20 text-[#FAF8F5]" : "bg-[#F2EFE9] text-[#525B56]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {visibleEvents.length > 0 ? (
        <div className="mt-7 grid gap-5 lg:grid-cols-2">
          {visibleEvents.map((item, index) => {
            const date = formatEventDate(item.startsAt);
            const category = getCategory(item);
            const message = `Hola, quisiera consultar sobre "${item.title}" (${date.full}) del Ministerio Gloria y Fuego.`;
            const tones = ["bg-[#E8EEF5]", "bg-[#EEF3F0]", "bg-[#FAF8F5]"];
            return (
              <article
                key={item.id}
                className={`grid gap-5 rounded-3xl border border-[#1B365D]/10 ${tones[index % tones.length]} p-5 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] sm:grid-cols-[5.25rem_1fr] sm:p-6`}
              >
                <div className="flex h-fit items-center gap-3 rounded-2xl bg-[#FAF8F5] p-3 text-center shadow-sm sm:flex-col sm:gap-0 sm:py-4">
                  <span className="font-serif text-3xl font-semibold leading-none text-[#1B365D]">{date.day}</span>
                  <span className="text-xs font-semibold tracking-[0.12em] text-[#4A6B5D] uppercase">{date.month}</span>
                </div>
                <div>
                  <EventCoverImage src={item.imageUrl} title={item.title} />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#FAF8F5]/85 px-3 py-1 text-xs font-semibold text-[#1B365D]">
                      {category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#525B56]">
                      <Clock3 className="size-3.5 text-[#C88A36]" aria-hidden="true" />
                      {date.full}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[#1F2421]">{item.title}</h3>
                  {item.description && <ExpandableText text={item.description} className="mt-2 text-sm leading-7 text-[#525B56]" />}
                  {item.location && (
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#1B365D]">
                      <MapPin className="size-3.5 text-[#C88A36]" aria-hidden="true" />
                      {item.location}
                    </p>
                  )}
                  <div className="mt-5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => downloadIcsEvent(item)}
                      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#4A6B5D] px-4 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
                    >
                      <Download className="size-4" aria-hidden="true" />
                      Archivo .ics
                    </button>
                    <a
                      href={calendarHref(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1B365D] px-4 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
                    >
                      <CalendarDays className="size-4 text-[#C88A36]" aria-hidden="true" />
                      Google Calendar
                    </a>
                    {whatsappNumber && (
                      <a
                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#FAF8F5]/85 px-4 text-xs font-semibold text-[#1B365D] transition hover:bg-[#FAF8F5]"
                      >
                        <MessageCircle className="size-4 text-[#4A6B5D]" aria-hidden="true" />
                        Consultar por WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-7 rounded-3xl border border-dashed border-[#4A6B5D]/25 bg-[#FAF8F5] p-7 text-sm leading-7 text-[#525B56]">
          No hay encuentros especiales en esta categoría por ahora. Las reuniones dominicales siguen siendo un espacio para encontrarnos; consulta los detalles en Contacto.
        </div>
      )}
    </div>
  );
}
