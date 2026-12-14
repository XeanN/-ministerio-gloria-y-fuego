import Link from "next/link";
import { getSocialHref } from "@/lib/content/social-links";
import { ArrowRight, CalendarDays, MapPin, Radio, Sparkles } from "lucide-react";
import { ActivitiesArchive, type PublicEventItem } from "@/components/community/ActivitiesArchive";
import { getPastEvents, getUpcomingEvents } from "@/lib/content/public-data";
import { PastActivities } from "@/components/community/PastActivities";
import { pageMetadata } from "@/lib/seo";
import { getPublicSchedule } from "@/lib/content/settings";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Actividades",
  description: "Próximas actividades y encuentros realizados del Ministerio Gloria y Fuego en el Rímac y en línea.",
  path: "/actividades",
});

type EventRow = Awaited<ReturnType<typeof getUpcomingEvents>>[number];

function toPublicEvent(item: EventRow): PublicEventItem {
  return {
    id: item.id,
    title: item.title,
    description: item.description,
    location: item.location,
    startsAt: item.startsAt.toISOString(),
    endsAt: item.endsAt?.toISOString() ?? null,
    imageUrl: item.coverUrl,
  };
}

export default async function ActivitiesPage() {
  const [upcoming, past, [sunday], facebookProfile] = await Promise.all([getUpcomingEvents(), getPastEvents(), getPublicSchedule(), getSocialHref("socialFacebookUrl")]);
  const events = upcoming.map(toPublicEvent);
  const pastEvents = past.map(toPublicEvent);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F2EFE9]/75 to-[#EEF3F0]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_84%_18%,rgba(200,138,54,0.15),transparent_45%),radial-gradient(ellipse_at_12%_88%,rgba(74,107,93,0.10),transparent_48%)]" />
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-18 lg:px-12">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] backdrop-blur-md">
            <CalendarDays className="size-4 text-[#C88A36]" aria-hidden="true" />
            Encuentros para compartir
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] font-semibold text-[#1F2421] sm:text-5xl lg:text-6xl">Nos encontramos en el Rímac y en línea</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[#525B56] sm:text-lg">Acompáñanos cada domingo. Aquí también encontrarás las actividades especiales confirmadas por el ministerio.</p>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <article className="relative overflow-hidden rounded-3xl bg-[#1B365D] p-7 text-[#FAF8F5] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.22)] sm:p-9">
              <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 size-64 rounded-full bg-[#C88A36]/15 blur-2xl" />
              <span className="relative flex size-12 items-center justify-center rounded-2xl bg-[#FAF8F5]/10 text-[#C88A36]"><MapPin className="size-6" aria-hidden="true" /></span>
              <p className="relative mt-5 text-xs font-semibold tracking-[0.18em] text-[#C88A36] uppercase">Culto dominical presencial</p>
              <h2 className="relative mt-2 font-serif text-2xl font-semibold sm:text-3xl">Te esperamos en casa</h2>
              <p className="relative mt-3 flex items-start gap-2 text-sm leading-7 text-[#FAF8F5]/85"><MapPin className="mt-1 size-4 shrink-0 text-[#C88A36]" aria-hidden="true" />{siteConfig.address}</p>
              <p className="relative mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#FAF8F5]"><CalendarDays className="size-4 text-[#C88A36]" aria-hidden="true" />{sunday?.day ?? "Domingos"} · {sunday?.time ?? "9:00 a. m. – 1:00 p. m."}</p>
              <div className="relative mt-6 flex flex-wrap gap-3">
                {siteConfig.mapsUrl && <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#C88A36] px-5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#B07628]">Cómo llegar <ArrowRight className="size-4" aria-hidden="true" /></a>}
                <Link href="/contacto" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#FAF8F5]/25 bg-[#FAF8F5]/10 px-5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#FAF8F5]/20">Consultar detalles</Link>
              </div>
            </article>

            <article className="relative overflow-hidden rounded-3xl border border-[#1B365D]/10 bg-[#EEF3F0] p-7 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] sm:p-9">
              <div aria-hidden="true" className="pointer-events-none absolute -right-10 -bottom-20 size-64 rounded-full bg-[#C88A36]/12 blur-2xl" />
              <span className="relative flex size-12 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#4A6B5D]"><Radio className="size-6" aria-hidden="true" /></span>
              <p className="relative mt-5 text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase">Transmisión en vivo</p>
              <h2 className="relative mt-2 font-serif text-2xl font-semibold text-[#1F2421] sm:text-3xl">Participa desde donde estés</h2>
              <p className="relative mt-3 max-w-lg text-sm leading-7 text-[#525B56]">Sigue el encuentro dominical desde la página oficial del ministerio en Facebook.</p>
              <p className="relative mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1B365D]"><CalendarDays className="size-4 text-[#C88A36]" aria-hidden="true" />{sunday?.day ?? "Domingos"} · {sunday?.time ?? "9:00 a. m. – 1:00 p. m."}</p>
              <div className="relative mt-6 flex flex-wrap gap-3">
                <Link href="/en-vivo" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4A6B5D] px-5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]">Ver transmisión <ArrowRight className="size-4" aria-hidden="true" /></Link>
                {facebookProfile && <a href={facebookProfile} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#FAF8F5] px-5 text-sm font-semibold text-[#1B365D] transition hover:bg-[#F2EFE9]">Facebook oficial</a>}
              </div>
            </article>
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="-mt-1 bg-[#EEF3F0] leading-none"><svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none"><path d="M0,26 C420,76 1020,0 1440,42 L1440,72 L0,72 Z" className="fill-[#F2EFE9]" /></svg></div>

      <section aria-labelledby="agenda-especial" className="bg-[#F2EFE9] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-8 max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase"><Sparkles className="size-4 text-[#C88A36]" aria-hidden="true" />Agenda de la comunidad</p>
            <h2 id="agenda-especial" className="mt-3 font-serif text-3xl font-semibold text-[#1F2421] sm:text-4xl">Próximos encuentros especiales</h2>
            <p className="mt-3 text-sm leading-7 text-[#525B56]">Las fechas y detalles de esta agenda vienen de los eventos publicados por el equipo del ministerio.</p>
          </div>
          <ActivitiesArchive
            events={events}
            whatsappNumber={siteConfig.whatsappNumber}
            address={siteConfig.address}
          />
        </div>
      </section>
      <PastActivities events={pastEvents} />
      <div aria-hidden="true" className={`-mt-1 ${pastEvents.length > 0 ? "bg-[#FAF8F5]" : "bg-[#F2EFE9]"} leading-none`}><svg viewBox="0 0 1440 64" fill="none" className="h-8 w-full sm:h-12" preserveAspectRatio="none"><path d="M0,32 C360,68 1080,0 1440,36 L1440,64 L0,64 Z" className="fill-[#1B365D]" /></svg></div>
    </>
  );
}
