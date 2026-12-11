import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, ExternalLink, Heart, MapPin, Radio, Share2 } from "lucide-react";
import { FacebookLiveEmbed } from "@/components/media/FacebookLiveEmbed";
import { getLiveStream } from "@/lib/content/public-data";
import { getPublicSettings } from "@/lib/content/settings";
import { normalizeVideoEmbedUrl } from "@/lib/content/video";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { formatSchedule } from "@/features/admin-settings/fields";
import { getSectionImages } from "@/lib/content/section-images";

export const metadata = pageMetadata({
  title: "En vivo",
  description:
    "Acompáñanos en vivo cada domingo, de 9:00 a. m. a 1:00 p. m., desde el Facebook oficial del Ministerio Gloria y Fuego.",
  path: "/en-vivo",
});
export const dynamic = "force-dynamic";

export default async function EnVivoPage() {
  const [settings, liveStream, images] = await Promise.all([getPublicSettings(), getLiveStream(), getSectionImages()]);
  const facebookUrl = settings.facebookUrl ?? siteConfig.facebookUrl;
  const officialStreamHref = liveStream?.url || settings.liveStreamUrl || facebookUrl || undefined;
  const normalizedEmbed = liveStream ? normalizeVideoEmbedUrl(liveStream.url) : null;

  const livePageUrl = new URL("/en-vivo", siteConfig.url).toString();
  const shareText = encodeURIComponent(
    `Te invito a acompañarnos en la transmisión del Ministerio Gloria y Fuego (${formatSchedule(settings.schedule[0], " ")}): ${livePageUrl}`,
  );
  const whatsappShareHref = `https://wa.me/?text=${shareText}`;

  return (
    <>
      {/* Encabezado sereno */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F2EFE9]/75 to-[#EEF3F0]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_18%,rgba(200,138,54,0.16),transparent_44%),radial-gradient(ellipse_at_12%_88%,rgba(27,54,93,0.10),transparent_48%)]"
        />

        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="space-y-4">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#1B365D] uppercase shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] backdrop-blur-md">
                <span className="relative flex size-2.5" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C88A36] opacity-75" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-[#C88A36]" />
                </span>
                Transmisión Dominical · 9:00 a. m. – 1:00 p. m.
              </p>

              <h1 className="font-serif text-4xl leading-tight font-semibold text-[#1F2421] sm:text-5xl">
                En vivo con nuestra comunidad
              </h1>
              <p className="max-w-2xl text-base leading-7 text-[#525B56] sm:text-lg">
                Únete a nuestro tiempo de alabanza, oración y enseñanza de la Palabra desde tu hogar o donde te encuentres.
              </p>
            </div>

            {officialStreamHref && (
              <a
                href={officialStreamHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] shadow-[0_12px_30px_-12px_rgba(27,54,93,0.45)] transition hover:-translate-y-0.5 hover:bg-[#284875]"
              >
                <Radio className="size-4 text-[#C88A36]" aria-hidden />
                Facebook Live oficial
                <ExternalLink className="size-4" aria-hidden />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Contenedor principal cinematográfico en Marino Sereno */}
      <section aria-label="Reproductor de transmisión en vivo" className="bg-[#FAF8F5] pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="overflow-hidden rounded-3xl border border-[#1B365D]/15 bg-[#1B365D] p-4 shadow-[0_20px_50px_-15px_rgba(27,54,93,0.28)] sm:p-6">
            {liveStream && !liveStream.platform.toLowerCase().includes("facebook") && normalizedEmbed ? (
              <div className="aspect-video overflow-hidden rounded-2xl bg-[#141B24]">
                <iframe
                  src={normalizedEmbed}
                  title={liveStream.title}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            ) : (
              <FacebookLiveEmbed
                pageUrl={liveStream?.url || facebookUrl}
                title={liveStream?.title || "Culto Dominical — Ministerio Gloria y Fuego"}
                scheduleLabel={formatSchedule(settings.schedule[0])}
                posterSrc={images.enVivoPoster}
              />
            )}

            {/* Barra inferior de acciones rápidas */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#FAF8F5]/12 bg-[#FAF8F5]/8 p-3.5 backdrop-blur-md sm:px-5">
              <p className="text-xs font-medium text-[#FAF8F5]/80 sm:text-sm">
                Acompaña la transmisión con oración y la Palabra abierta:
              </p>

              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/peticiones"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#C88A36] px-5 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#B07628] sm:text-sm"
                >
                  <Heart className="size-4" aria-hidden />
                  Enviar petición de oración ahora
                </Link>

                <Link
                  href="/biblia"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#FAF8F5]/20 bg-[#FAF8F5]/12 px-5 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#FAF8F5]/20 sm:text-sm"
                >
                  <BookOpen className="size-4 text-[#C88A36]" aria-hidden />
                  Abrir Biblia RVR1960
                </Link>

                <a
                  href={whatsappShareHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#FAF8F5]/20 bg-[#4A6B5D] px-5 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#385448] sm:text-sm"
                >
                  <Share2 className="size-4" aria-hidden />
                  Compartir transmisión por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Separador curvo hacia Arena Suave */}
      <div aria-hidden className="-mt-1 bg-[#FAF8F5] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,28 C420,76 1020,0 1440,42 L1440,72 L0,72 Z" className="fill-[#F2EFE9]" />
        </svg>
      </div>

      {/* Bloque inferior de invitación presencial */}
      <section aria-labelledby="invitacion-presencial" className="bg-[#F2EFE9] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-center gap-8 rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-7 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#4A6B5D] uppercase">
                Casa de oración presencial
              </p>
              <h2 id="invitacion-presencial" className="font-serif text-3xl font-semibold text-[#1F2421]">
                También puedes acompañarnos en persona
              </h2>
              <p className="text-base leading-7 text-[#525B56]">
                Será una alegría recibirte junto a tu familia en nuestra sede del Rímac. Las puertas están abiertas para compartir en alabanza, oración y comunión.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                {siteConfig.mapsUrl && (
                  <a
                    href={siteConfig.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
                  >
                    <MapPin className="size-4 text-[#C88A36]" aria-hidden />
                    Ver en Google Maps
                  </a>
                )}
                <Link
                  href="/predicas"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#EEF3F0] px-6 text-sm font-semibold text-[#385448] transition hover:bg-[#4A6B5D] hover:text-[#FAF8F5]"
                >
                  Ver prédicas grabadas
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>

            <div className="space-y-4 rounded-2xl bg-[#EEF3F0] p-6">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#1B365D]">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#4A6B5D] uppercase">Dirección oficial</p>
                  <p className="mt-1 text-sm font-semibold text-[#1F2421]">
                    {siteConfig.address ?? "Av. Samuel Alcázar 348, Rímac 15093, Lima, Perú"}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#4A6B5D]/15 pt-4">
                <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#4A6B5D] uppercase">
                  <Calendar className="size-4 text-[#C88A36]" aria-hidden />
                  Horarios de reunión
                </p>
                <ul className="mt-3 space-y-2">
                  {settings.schedule.map((item) => (
                    <li
                      key={`${item.day}-${item.time}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FAF8F5] px-4 py-2.5 text-sm"
                    >
                      <span className="font-semibold text-[#1F2421]">{item.day}</span>
                      <span className="text-[#525B56]">
                        {item.time} · {item.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Separador curvo hacia Footer */}
      <div aria-hidden className="-mt-1 bg-[#F2EFE9] leading-none">
        <svg viewBox="0 0 1440 64" fill="none" className="h-8 w-full sm:h-12" preserveAspectRatio="none">
          <path d="M0,32 C360,68 1080,0 1440,36 L1440,64 L0,64 Z" className="fill-[#1B365D]" />
        </svg>
      </div>
    </>
  );
}
