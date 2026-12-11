// Bloque del Home que destaca el próximo evento publicado: flyer completo, fecha/hora en Lima, lugar, extracto
// y botones «Confirmar asistencia por WhatsApp» y «Ver todas las actividades». No se muestra si no hay evento.
// Consume: event-invite.ts, FramedImage, lib/site (whatsappLink). Usado por: app/(public)/page.tsx.

import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { FramedImage } from "@/components/media/FramedImage";
import { whatsappLink } from "@/lib/site";
import { attendanceMessage, eventDayLabel, eventTimeLabel } from "./event-invite";

export type NextEvent = {
  title: string;
  description: string | null;
  location: string | null;
  startsAt: Date;
  coverUrl: string | null;
};

function excerpt(text: string | null, max = 220): string | null {
  if (!text) return null;
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max).replace(/\s+\S*$/, "")}…` : flat;
}

export function NextEventHighlight({ event }: { event: NextEvent | null }) {
  if (!event) return null;
  const confirmHref = whatsappLink(attendanceMessage(event.title, event.startsAt));
  const summary = excerpt(event.description);

  return (
    <section aria-labelledby="proximo-evento" className="bg-[#F2EFE9] pt-12 sm:pt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-6 overflow-hidden rounded-[2rem] border border-[#1B365D]/10 bg-[#FAF8F5] p-4 shadow-warm sm:p-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10 md:p-8">
          {event.coverUrl && (
            <div className="overflow-hidden rounded-3xl">
              <FramedImage src={event.coverUrl} alt={`Flyer: ${event.title}`} layout="natural" maxHeightClass="max-h-[32rem]" priority sizes="(min-width: 768px) 40vw, 100vw" />
            </div>
          )}
          <div className={event.coverUrl ? "" : "md:col-span-2"}>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#C88A36]/12 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-[#8A5A1C] uppercase">
              <Sparkles className="size-3.5" aria-hidden />
              Próximo encuentro
            </p>
            <h2 id="proximo-evento" className="mt-4 font-serif text-3xl leading-tight font-semibold text-[#1F2421] sm:text-4xl">{event.title}</h2>
            <ul className="mt-5 space-y-2 text-sm text-[#1B365D]">
              <li className="flex items-center gap-2 font-semibold">
                <CalendarDays className="size-4 shrink-0 text-[#C88A36]" aria-hidden />
                <span className="first-letter:uppercase">{eventDayLabel(event.startsAt)}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock3 className="size-4 shrink-0 text-[#C88A36]" aria-hidden />
                {eventTimeLabel(event.startsAt)} (hora de Lima)
              </li>
              {event.location && (
                <li className="flex items-center gap-2">
                  <MapPin className="size-4 shrink-0 text-[#C88A36]" aria-hidden />
                  {event.location}
                </li>
              )}
            </ul>
            {summary && <p className="mt-4 text-sm leading-7 text-[#525B56]">{summary}</p>}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {confirmHref && (
                <a href={confirmHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] shadow-sm transition hover:bg-[#385448] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A36]">
                  <MessageCircle className="size-4" aria-hidden />
                  Confirmar asistencia por WhatsApp
                </a>
              )}
              <Link href="/actividades" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#1B365D]/15 bg-white px-6 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A36]">
                Ver todas las actividades
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
