// Sección «Actividades anteriores / Encuentros realizados» de /actividades: tarjetas con distintivo «Realizado»,
// sin botones de calendario ni WhatsApp. No se muestra si no hay actividades pasadas.
// Consume: activity-helpers.ts (fechas en hora de Lima), EventCoverImage.tsx, ExpandableText. Usado por: app/(public)/actividades/page.tsx.

import { CheckCircle2, Clock3, History, MapPin } from "lucide-react";
import { ExpandableText } from "@/components/ui/expandable-text";
import { EventCoverImage } from "./EventCoverImage";
import { formatEventDate, type PublicEventItem } from "./activity-helpers";

function PastActivityCard({ item }: { item: PublicEventItem }) {
  const date = formatEventDate(item.startsAt);
  return (
    <article className="flex flex-col rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-5 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.10)] sm:p-6">
      <EventCoverImage src={item.imageUrl} title={item.title} />
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF3F0] px-3 py-1 text-xs font-semibold text-[#385448]">
          <CheckCircle2 className="size-3.5" aria-hidden="true" />
          Realizado
        </span>
        <span className="inline-flex items-center gap-1 text-xs text-[#525B56]">
          <Clock3 className="size-3.5 text-[#C88A36]" aria-hidden="true" />
          {date.full}
        </span>
      </div>
      <h3 className="mt-3 font-serif text-xl font-semibold text-[#1F2421] sm:text-2xl">{item.title}</h3>
      {item.location && (
        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#1B365D]">
          <MapPin className="size-3.5 text-[#C88A36]" aria-hidden="true" />
          {item.location}
        </p>
      )}
      {item.description && <ExpandableText text={item.description} lines={3} minLength={160} className="mt-2 text-sm leading-7 text-[#525B56]" />}
    </article>
  );
}

export function PastActivities({ events }: { events: PublicEventItem[] }) {
  if (events.length === 0) return null;
  return (
    <section aria-labelledby="actividades-anteriores" className="bg-[#FAF8F5] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-8 max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase">
            <History className="size-4 text-[#C88A36]" aria-hidden="true" />
            Encuentros realizados
          </p>
          <h2 id="actividades-anteriores" className="mt-3 font-serif text-3xl font-semibold text-[#1F2421] sm:text-4xl">Actividades anteriores</h2>
          <p className="mt-3 text-sm leading-7 text-[#525B56]">Un recuerdo de lo que Dios ha hecho en nuestros encuentros, del más reciente al más antiguo.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {events.map((item) => <PastActivityCard key={item.id} item={item} />)}
        </div>
      </div>
    </section>
  );
}
