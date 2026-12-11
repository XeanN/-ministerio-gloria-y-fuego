"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CalendarDays, Download, MessageCircle } from "lucide-react";
import { ActivityCard } from "./ActivityCard";
import { calendarHref, categories, downloadIcsEvent, getCategory, type EventCategory, type PublicEventItem } from "./activity-helpers";

export type { PublicEventItem };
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
            return <ActivityCard key={item.id} item={item} index={index} whatsappNumber={whatsappNumber} />;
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
