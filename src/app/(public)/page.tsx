import Link from "next/link";
import { ArrowRight, HandHeart, HeartHandshake, MapPin, Radio, Users } from "lucide-react";
import { Hero } from "@/components/hero/Hero";
import { siteConfig } from "@/lib/site";
import { formatSchedule, formatScheduleStart } from "@/features/admin-settings/fields";
import { getPublicSchedule } from "@/lib/content/settings";
import { getSectionImages } from "@/lib/content/section-images";
import { getNextEvent } from "@/lib/content/public-data";
import { NextEventHighlight } from "@/components/home/NextEventHighlight";
import { CommunityBento } from "@/components/home/CommunityBento";
import { FamilySection } from "@/components/home/FamilySection";

const quickLinks = [
  {
    href: "/en-vivo",
    icon: Radio,
    title: "En vivo",
    text: "Conéctate a nuestras transmisiones dominicales de oración, alabanza y enseñanza estés donde estés.",
    badge: "Domingos 9:00 a. m.", // respaldo; se reemplaza con el horario de la configuración
    tone: "marine",
  },
  {
    href: "/peticiones",
    icon: HandHeart,
    title: "Peticiones de oración",
    text: "Comparte tu necesidad de forma privada y cercana. Nuestro equipo de intercesión orará por ti.",
    badge: "Privado y gratuito",
    tone: "sage",
  },
  {
    href: "/nosotros",
    icon: Users,
    title: "Nosotros",
    text: "Conoce nuestro corazón, nuestra historia en Lima y cómo puedes formar parte de esta familia.",
    badge: "Casa de oración",
    tone: "marine",
  },
  {
    href: "/colabora",
    icon: HeartHandshake,
    title: "Colabora",
    text: "Si deseas sembrar voluntariamente en este ministerio, descubre cómo hacerlo con total transparencia.",
    badge: "Siempre voluntario",
    tone: "sage",
  },
] as const;

export default async function HomePage() {
  const [[mainSchedule], images, nextEvent] = await Promise.all([getPublicSchedule(), getSectionImages(), getNextEvent()]);
  const links = quickLinks.map((link) =>
    link.href === "/en-vivo" && mainSchedule ? { ...link, badge: formatScheduleStart(mainSchedule) } : link,
  );

  return (
    <>
      <Hero />

      {/* Separador curvo suave hacia Arena Suave */}
      <div aria-hidden className="-mt-1 bg-[#FAF8F5] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,28 C420,76 1020,0 1440,42 L1440,72 L0,72 Z" className="fill-[#F2EFE9]" />
        </svg>
      </div>

      <NextEventHighlight event={nextEvent} />

      {/* Sección 1: Un espacio para ti */}
      <section id="bienvenido" aria-labelledby="accesos" className="relative overflow-hidden bg-[#F2EFE9]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_12%,rgba(200,138,54,0.10),transparent_42%),radial-gradient(ellipse_at_8%_90%,rgba(74,107,93,0.09),transparent_46%)]"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#4A6B5D] uppercase">Un espacio para ti</p>
              <h2 id="accesos" className="mt-2 font-serif text-3xl font-semibold text-[#1F2421] sm:text-4xl">
                Bienvenido a casa
              </h2>
            </div>
            <p className="max-w-lg text-base leading-7 text-[#525B56]">
              La oración es gratuita. La colaboración es voluntaria. La comunidad es para todos.
            </p>
          </div>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {links.map(({ href, icon: Icon, title, text, badge, tone }) => {
              const isMarine = tone === "marine";
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`group flex h-full flex-col justify-between gap-5 rounded-3xl border border-[#1B365D]/10 p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A6B5D] ${
                      isMarine
                        ? "bg-gradient-to-br from-[#FAF8F5] via-[#FAF8F5] to-[#1B365D]/[0.06]"
                        : "bg-gradient-to-br from-[#FAF8F5] via-[#FAF8F5] to-[#EEF3F0]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`flex size-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
                            isMarine
                              ? "bg-[#1B365D]/10 text-[#1B365D]"
                              : "bg-[#4A6B5D]/12 text-[#385448]"
                          }`}
                        >
                          <Icon className="size-6" aria-hidden />
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${
                            isMarine
                              ? "bg-[#1B365D]/8 text-[#1B365D]"
                              : "bg-[#EEF3F0] text-[#385448]"
                          }`}
                        >
                          {badge}
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-xl font-semibold text-[#1F2421]">{title}</h3>
                      <p className="mt-2.5 text-sm leading-6 text-[#525B56]">{text}</p>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                        isMarine ? "text-[#1B365D]" : "text-[#4A6B5D]"
                      }`}
                    >
                      Explorar
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Separador curvo suave hacia Blanco Lino Cálido */}
      <div aria-hidden className="-mt-1 bg-[#F2EFE9] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,44 C380,4 1060,72 1440,24 L1440,72 L0,72 Z" className="fill-[#FAF8F5]" />
        </svg>
      </div>

      <CommunityBento images={images} />
      {/* Separador curvo suave hacia Verde Salvia Muy Claro */}
      <div aria-hidden className="-mt-1 bg-[#FAF8F5] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,22 C460,72 980,8 1440,46 L1440,72 L0,72 Z" className="fill-[#EEF3F0]" />
        </svg>
      </div>

      <FamilySection images={images} scheduleLabel={formatSchedule(mainSchedule, ", ")} />
      {/* Separador curvo suave hacia Arena Suave */}
      <div aria-hidden className="-mt-1 bg-[#EEF3F0] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,40 C420,4 1020,72 1440,24 L1440,72 L0,72 Z" className="fill-[#FAF8F5]" />
        </svg>
      </div>

      {/* Bloque cálido de cierre antes del Footer */}
      <section aria-labelledby="oracion-cierre" className="bg-[#FAF8F5] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#1B365D]/10 bg-gradient-to-br from-[#F2EFE9] via-[#FAF8F5] to-[#EEF3F0] p-8 shadow-[0_20px_50px_-15px_rgba(27,54,93,0.14)] sm:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 -right-16 size-64 rounded-full bg-[#C88A36]/15 blur-2xl"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#4A6B5D] uppercase">
                  Acompañamiento cercano
                </p>
                <h2 id="oracion-cierre" className="mt-2 font-serif text-3xl font-semibold text-[#1F2421] sm:text-4xl">
                  ¿Necesitas oración hoy?
                </h2>
                <p className="mt-3 text-base leading-7 text-[#525B56]">
                  No estás solo. Escríbenos con total confianza y nuestro equipo orará por ti y tu familia.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/peticiones"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#C88A36] px-7 text-sm font-semibold text-[#FAF8F5] shadow-[0_12px_30px_-10px_rgba(200,138,54,0.55)] transition hover:-translate-y-0.5 hover:bg-[#B07628]"
                >
                  Enviar mi petición
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
                {siteConfig.mapsUrl && (
                  <a
                    href={siteConfig.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#FAF8F5] px-6 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"
                  >
                    <MapPin className="size-4 text-[#4A6B5D]" aria-hidden />
                    Ver mapa
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Separador curvo suave hacia el Footer Marino Sereno */}
      <div aria-hidden className="-mt-1 bg-[#FAF8F5] leading-none">
        <svg viewBox="0 0 1440 64" fill="none" className="h-8 w-full sm:h-12" preserveAspectRatio="none">
          <path d="M0,32 C360,68 1080,0 1440,36 L1440,64 L0,64 Z" className="fill-[#1B365D]" />
        </svg>
      </div>
    </>
  );
}
