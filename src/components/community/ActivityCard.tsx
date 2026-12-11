"use client";
// Tarjeta de una actividad: imagen (sin recortes), fecha en hora de Lima, descripción con «Leer más» y botones de calendario/WhatsApp.
// Consume: activity-helpers.ts, EventCoverImage.tsx, ExpandableText. Usado por: ActivitiesArchive.tsx.

import { CalendarDays, Clock3, Download, MapPin, MessageCircle } from "lucide-react";
import { ExpandableText } from "@/components/ui/expandable-text";
import { EventCoverImage } from "./EventCoverImage";
import { calendarHref, downloadIcsEvent, formatEventDate, getCategory, type PublicEventItem } from "./activity-helpers";

const TONES = ["bg-[#E8EEF5]", "bg-[#EEF3F0]", "bg-[#FAF8F5]"];

export function ActivityCard({ item, index, whatsappNumber }: { item: PublicEventItem; index: number; whatsappNumber: string | null }) {
  const date = formatEventDate(item.startsAt);
  const category = getCategory(item);
  const message = `Hola, quisiera consultar sobre "${item.title}" (${date.full}) del Ministerio Gloria y Fuego.`;
  return (
    <article
      className={`grid gap-5 rounded-3xl border border-[#1B365D]/10 ${TONES[index % TONES.length]} p-5 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] sm:grid-cols-[5.25rem_1fr] sm:p-6`}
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
}
