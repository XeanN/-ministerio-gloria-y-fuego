import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Compass, Eye, Heart, MapPin, Sparkles } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { formatSchedule, formatScheduleStart } from "@/features/admin-settings/fields";
import { getPublicSchedule } from "@/lib/content/settings";
import { getSectionImages } from "@/lib/content/section-images";
import { isRemoteImage } from "@/lib/media/r2-public-url";

export const metadata = pageMetadata({
  title: "Nosotros",
  description:
    "Conoce la historia, misión, visión y pilares espirituales del Ministerio Gloria y Fuego en el Rímac, Lima, Perú.",
  path: "/nosotros",
});

const spiritualPillars = [
  {
    icon: Heart,
    badge: "Gracia y gratuidad",
    title: "La oración es gratuita",
    text: "Creemos que buscar a Dios y recibir intercesión no tiene precio. Cualquier persona puede acercarse con confianza y sin costo.",
    cardClass: "bg-[#E8EEF5] border-[#1B365D]/12",
    iconClass: "bg-[#1B365D] text-[#FAF8F5]",
    badgeClass: "text-[#1B365D]",
  },
  {
    icon: Eye,
    badge: "Generosidad libre",
    title: "La colaboración es voluntaria",
    text: "Nadie está obligado a dar para recibir palabra, oración o cuidado pastoral. Cada siembra nace de un corazón agradecido y libre.",
    cardClass: "bg-[#EEF3F0] border-[#4A6B5D]/15",
    iconClass: "bg-[#4A6B5D] text-[#FAF8F5]",
    badgeClass: "text-[#385448]",
  },
  {
    icon: Compass,
    badge: "Puertas abiertas",
    title: "La comunidad es para todos",
    text: "Niños, jóvenes, padres y adultos mayores comparten la misma mesa de fe, aprendiendo juntos de las Escrituras en unidad.",
    cardClass: "bg-[#F2EFE9] border-[#C88A36]/20",
    iconClass: "bg-[#C88A36] text-[#FAF8F5]",
    badgeClass: "text-[#B07628]",
  },
] as const;

export default async function NosotrosPage() {
  const [[mainSchedule], images] = await Promise.all([getPublicSchedule(), getSectionImages()]);

  return (
    <>
      {/* Hero suave */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F2EFE9]/75 to-[#EEF3F0] text-[#1F2421]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_18%,rgba(200,138,54,0.16),transparent_44%),radial-gradient(ellipse_at_12%_88%,rgba(27,54,93,0.10),transparent_48%)]"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] backdrop-blur-md">
              <Sparkles className="size-3.5 text-[#C88A36]" aria-hidden />
              Nuestra identidad · Rímac, Lima
            </p>
            <h1 className="font-serif text-4xl leading-[1.1] font-semibold tracking-tight text-[#1F2421] sm:text-5xl lg:text-6xl">
              Una casa de oración en el corazón del <span className="text-[#1B365D] italic">Rímac.</span>
            </h1>
            <p className="max-w-xl text-base leading-8 text-[#525B56] sm:text-lg">
              En el Ministerio Gloria y Fuego caminamos con sencillez, fe y amor por la Palabra. Nacimos con el deseo de abrir un hogar espiritual luminoso donde cada persona encuentre paz, escucha y oración sincera.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/peticiones"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#4A6B5D] px-7 text-sm font-semibold text-[#FAF8F5] shadow-[0_12px_30px_-12px_rgba(27,54,93,0.3)] transition hover:-translate-y-0.5 hover:bg-[#385448]"
              >
                Comparte tu petición
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="/contacto"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#1B365D]/18 bg-[#FAF8F5]/85 px-6 text-sm font-semibold text-[#1B365D] backdrop-blur-md transition hover:bg-[#EEF3F0]"
              >
                <MapPin className="size-4 text-[#C88A36]" aria-hidden />
                Visítanos en el Rímac
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[490px] lg:max-w-none">
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-3xl border border-[#FAF8F5]/80 bg-[#F2EFE9] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.2)]">
              <Image
                src={images.nosotrosMain} unoptimized={isRemoteImage(images.nosotrosMain)}
                alt="Reunión del Ministerio Gloria y Fuego en el Rímac"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/55 via-transparent to-transparent"
              />
              <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-[#FAF8F5]/35 bg-[#FAF8F5]/88 p-4 backdrop-blur-md">
                <p className="text-xs font-semibold tracking-wider text-[#4A6B5D] uppercase">Casa de oración</p>
                <p className="mt-1 font-serif text-lg font-medium text-[#1F2421]">
                  Av. Samuel Alcázar 348, Rímac · {formatScheduleStart(mainSchedule)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Separador curvo hacia Arena Suave */}
      <div aria-hidden className="-mt-1 bg-[#EEF3F0] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,24 C420,76 1020,0 1440,42 L1440,72 L0,72 Z" className="fill-[#F2EFE9]" />
        </svg>
      </div>

      {/* Bloque narrativo 1: Historia */}
      <section aria-labelledby="historia" className="bg-[#F2EFE9] py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#FAF8F5] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.16)]">
            <Image
              src={images.nosotrosFamilies} unoptimized={isRemoteImage(images.nosotrosFamilies)}
              alt="Miembros y familias del Ministerio Gloria y Fuego en el Rímac"
              fill
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4A6B5D] uppercase">Nuestra historia</p>
            <h2 id="historia" className="font-serif text-3xl leading-snug font-semibold text-[#1F2421] sm:text-4xl">
              Un altar encendido en Lima para servir con amor
            </h2>
            <p className="text-base leading-8 text-[#525B56]">
              Desde nuestra casa de oración en la <strong className="font-semibold text-[#1F2421]">Av. Samuel Alcázar 348, Rímac</strong>, nos reunimos como familia espiritual para levantar oración constante, adorar juntos y abrir las Escrituras con claridad para la vida cotidiana.
            </p>
            <p className="text-base leading-8 text-[#525B56]">
              Hoy extendemos ese mismo abrazo presencial hacia el mundo digital: transmitimos cada domingo, compartimos enseñanzas bíblicas, ofrecemos recursos gratuitos y recibimos peticiones de oración de personas dentro y fuera del Perú.
            </p>
          </div>
        </div>
      </section>

      {/* Bloque narrativo 2: Misión (orden alternado) */}
      <section aria-labelledby="mision" className="bg-[#FAF8F5] py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
          <div className="space-y-5 lg:order-1">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C88A36] uppercase">Nuestra misión</p>
            <h2 id="mision" className="font-serif text-3xl leading-snug font-semibold text-[#1F2421] sm:text-4xl">
              Acompañar en oración y compartir la Palabra sin barreras
            </h2>
            <p className="text-base leading-8 text-[#525B56]">
              Existimos para que toda persona que llega cansada, inquieta o buscando dirección encuentre un refugio de oración genuina, enseñanza bíblica sana y una comunidad que ora por ella con respeto y confidencialidad.
            </p>
            <blockquote className="rounded-2xl border border-[#1B365D]/10 bg-[#F2EFE9] p-5 font-serif text-lg leading-relaxed text-[#1B365D] italic">
              “La oración es gratuita. La colaboración es voluntaria. La comunidad es para todos.”
            </blockquote>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#F2EFE9] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.16)] lg:order-2">
            <Image
              src={images.nosotrosWorship} unoptimized={isRemoteImage(images.nosotrosWorship)}
              alt="Tiempo de adoración y oración en la congregación"
              fill
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Bloque narrativo 3: Visión */}
      <section aria-labelledby="vision" className="bg-[#EEF3F0] py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#FAF8F5] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.16)]">
            <Image
              src={images.nosotrosUnity} unoptimized={isRemoteImage(images.nosotrosUnity)}
              alt="Comunidad reunida aprendiendo y orando en unidad"
              fill
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4A6B5D] uppercase">Nuestra visión</p>
            <h2 id="vision" className="font-serif text-3xl leading-snug font-semibold text-[#1F2421] sm:text-4xl">
              Familias arraigadas en la fe y listas para servir
            </h2>
            <p className="text-base leading-8 text-[#525B56]">
              Anhelamos ver hogares restaurados en Lima y más allá: niños que crecen conociendo el amor de Dios a través de historias y juegos, jóvenes firmes en su propósito y familias que sostienen unas a otras en oración.
            </p>
            <p className="text-base leading-8 text-[#525B56]">
              Cada enseñanza, transmisión y recurso digital busca fortalecer esa vida diaria con Dios dentro y fuera del domingo.
            </p>
          </div>
        </div>
      </section>

      {/* Separador curvo hacia Blanco Lino Cálido */}
      <div aria-hidden className="-mt-1 bg-[#EEF3F0] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,40 C380,4 1060,72 1440,26 L1440,72 L0,72 Z" className="fill-[#FAF8F5]" />
        </svg>
      </div>

      {/* Pilares espirituales con tarjetas pastel serenas */}
      <section aria-labelledby="pilares" className="bg-[#FAF8F5] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4A6B5D] uppercase">Valores de fe</p>
            <h2 id="pilares" className="mt-2 font-serif text-3xl font-semibold text-[#1F2421] sm:text-4xl">
              Nuestros pilares espirituales
            </h2>
            <p className="mt-3 text-base leading-7 text-[#525B56]">
              Tres convicciones sencillas que guían todo lo que hacemos como iglesia y plataforma cristiana.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {spiritualPillars.map(({ icon: Icon, badge, title, text, cardClass, iconClass, badgeClass }) => (
              <article
                key={title}
                className={`flex flex-col justify-between rounded-3xl border p-8 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)] ${cardClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className={`flex size-12 items-center justify-center rounded-2xl shadow-sm ${iconClass}`}>
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <span className={`text-xs font-semibold tracking-[0.14em] uppercase ${badgeClass}`}>
                      {badge}
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-semibold text-[#1F2421]">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#525B56]">{text}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Invitación presencial */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-[#1B365D] p-8 text-[#FAF8F5] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.22)] sm:p-10 md:flex-row md:items-center">
            <div className="space-y-2">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#C88A36] uppercase">
                <Calendar className="size-4" aria-hidden />
                {formatSchedule(mainSchedule)}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#FAF8F5] sm:text-3xl">
                Te esperamos en el Rímac
              </h3>
              <p className="flex items-center gap-2 text-sm text-[#FAF8F5]/80">
                <MapPin className="size-4 shrink-0 text-[#C88A36]" aria-hidden />
                {siteConfig.address}
              </p>
            </div>
            {siteConfig.mapsUrl && (
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-[#C88A36] px-7 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#B07628]"
              >
                Cómo llegar en Google Maps
                <ArrowRight className="size-4" aria-hidden />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Separador curvo hacia Footer */}
      <div aria-hidden className="-mt-1 bg-[#FAF8F5] leading-none">
        <svg viewBox="0 0 1440 64" fill="none" className="h-8 w-full sm:h-12" preserveAspectRatio="none">
          <path d="M0,32 C360,68 1080,0 1440,36 L1440,64 L0,64 Z" className="fill-[#1B365D]" />
        </svg>
      </div>
    </>
  );
}
