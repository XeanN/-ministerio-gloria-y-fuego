import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Heart, MapPin, ShieldCheck, Sparkles, Users } from "lucide-react";
import { getPublicTestimonials } from "@/lib/content/public-data";
import { pageMetadata } from "@/lib/seo";
import { getPublicSchedule } from "@/lib/content/settings";
import { siteConfig, whatsappLink } from "@/lib/site";
import { getSectionImages } from "@/lib/content/section-images";
import { isRemoteImage } from "@/lib/media/r2-public-url";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Comunidad",
  description: "Conoce las áreas de comunidad, cómo es una visita en el Rímac y los testimonios del Ministerio Gloria y Fuego.",
  path: "/comunidad",
});

const areas = [
  {
    title: "Familias",
    description: "Un espacio para crecer en la fe, acompañarnos y compartir en familia.",
    tone: "bg-[#E8EEF5]",
    icon: Heart,
  },
  {
    title: "Jóvenes",
    description: "Conoce oportunidades para participar, aprender y servir junto a otros jóvenes.",
    tone: "bg-[#EEF3F0]",
    icon: Sparkles,
  },
  {
    title: "Niños",
    description: "Consulta con el equipo qué espacios para niños están disponibles en cada encuentro.",
    tone: "bg-[#F2EFE9]",
    icon: Users,
  },
  {
    title: "Intercesión",
    description: "Acompañamos en oración con cuidado, respeto y confidencialidad.",
    tone: "bg-[#EEF3F0]",
    icon: ShieldCheck,
  },
] as const;

const visitGuideSteps = [
  {
    step: "01",
    title: "Llegada sin formalidades",
    text: "Ven tal como eres. No necesitas vestimenta especial ni inscripción previa para acompañarnos en el Rímac.",
    icon: MapPin,
  },
  {
    step: "02",
    title: "Alabanza y Palabra clara",
    text: "Compartimos un tiempo sereno de adoración, oración y enseñanza bíblica comprensible para cada etapa.",
    icon: BookOpen,
  },
  {
    step: "03",
    title: "Espacio para toda la familia",
    text: "Niños, jóvenes, padres y adultos mayores comparten en un ambiente cálido, respetuoso y cercano.",
    icon: Users,
  },
  {
    step: "04",
    title: "Oración gratuita y cero presiones",
    text: "La oración es gratuita y la colaboración es voluntaria. Nadie te pedirá dinero ni compromisos obligatorios.",
    icon: Heart,
  },
] as const;

const sharedMoments = [
  { src: "/images/reunion-gloria-y-fuego.jpeg", alt: "Reunión de la congregación Gloria y Fuego" },
  { src: "/images/comunidad-gloria-y-fuego.jpeg", alt: "Familias y miembros de la comunidad Gloria y Fuego" },
  { src: "/images/WhatsApp Image 2026-11-22 at 3.10.54 PM.jpeg", alt: "Momento compartido durante un encuentro de oración" },
] as const;

function whatsappHref(area: string, action: string) {
  return whatsappLink(`Hola, quisiera ${action} en el área de ${area} del Ministerio Gloria y Fuego.`) ?? "/contacto";
}

function CurvedSeparator({ fill }: { fill: string }) {
  return (
    <div aria-hidden="true" className="-mt-1 leading-none">
      <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
        <path d="M0,26 C420,76 1020,0 1440,42 L1440,72 L0,72 Z" fill={fill} />
      </svg>
    </div>
  );
}

export default async function CommunityPage() {
  const stories = await getPublicTestimonials();
  const [[sunday], images] = await Promise.all([getPublicSchedule(), getSectionImages()]);
  const momentSlots = ["comunidadMoment1", "comunidadMoment2", "comunidadMoment3"] as const;
  const moments = sharedMoments.map((moment, index) => ({ ...moment, src: images[momentSlots[index]] }));

  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F2EFE9]/75 to-[#EEF3F0]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_18%,rgba(200,138,54,0.16),transparent_44%),radial-gradient(ellipse_at_12%_88%,rgba(27,54,93,0.10),transparent_48%)]"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:px-12">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] backdrop-blur-md">
              <Sparkles className="size-4 text-[#C88A36]" aria-hidden="true" />
              Una comunidad para caminar juntos
            </p>
            <h1 className="font-serif text-4xl leading-[1.1] font-semibold tracking-tight text-[#1F2421] sm:text-5xl lg:text-6xl">
              Hay un lugar para ti <span className="text-[#1B365D] italic">en nuestra comunidad.</span>
            </h1>
            <p className="max-w-xl text-base leading-8 text-[#525B56] sm:text-lg">
              Nos reunimos en <strong className="font-semibold text-[#1F2421]">{siteConfig.address}</strong> para orar, aprender de la Palabra y acompañarnos con respeto en cada etapa de la vida.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contacto"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#4A6B5D] px-7 text-sm font-semibold text-[#FAF8F5] shadow-[0_12px_30px_-12px_rgba(27,54,93,0.3)] transition hover:-translate-y-0.5 hover:bg-[#385448]"
              >
                Conoce cómo participar <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/actividades"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#1B365D]/18 bg-[#FAF8F5]/85 px-6 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"
              >
                <CalendarDays className="size-4 text-[#C88A36]" aria-hidden="true" />
                Ver horarios y agenda
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-2xl lg:ml-auto">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#FAF8F5]/80 bg-[#F2EFE9] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.2)]">
              <Image
                src={images.comunidadMain} unoptimized={isRemoteImage(images.comunidadMain)}
                alt="Miembros y familias reunidos en el Ministerio Gloria y Fuego"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 52vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/45 via-transparent to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-[#FAF8F5]/40 bg-[#FAF8F5]/90 p-5 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.18)] backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-6 sm:p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">Nuestro principio</p>
                <p className="mt-2 font-serif text-xl leading-snug font-semibold text-[#1B365D] sm:text-2xl">
                  «La oración es gratuita. La colaboración es voluntaria. La comunidad es para todos.»
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CurvedSeparator fill="#F2EFE9" />

      <section aria-labelledby="areas-comunidad" className="bg-[#F2EFE9] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase">Grupos de crecimiento y ministerios</p>
            <h2 id="areas-comunidad" className="mt-3 font-serif text-3xl leading-tight font-semibold text-[#1F2421] sm:text-4xl">
              Crecer y servir, en comunidad
            </h2>
            <p className="mt-3 text-base leading-7 text-[#525B56]">
              Escríbenos para conocer los espacios disponibles y encontrar cómo participar.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {areas.map((area) => {
              const Icon = area.icon;
              return (
                <article
                  key={area.title}
                  className={`flex min-h-full flex-col rounded-3xl border border-[#1B365D]/10 ${area.tone} p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]`}
                >
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-[#FAF8F5]/85 text-[#1B365D] shadow-sm">
                    <Icon className="size-5 text-[#4A6B5D]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#1F2421]">{area.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-7 text-[#525B56]">{area.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      href={whatsappHref(area.title, "consultar información")}
                      target={siteConfig.whatsappNumber ? "_blank" : undefined}
                      rel={siteConfig.whatsappNumber ? "noopener noreferrer" : undefined}
                      className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#1B365D] px-4 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
                    >
                      Pedir información
                    </a>
                    <a
                      href={whatsappHref(area.title, "conocer cómo unirme")}
                      target={siteConfig.whatsappNumber ? "_blank" : undefined}
                      rel={siteConfig.whatsappNumber ? "noopener noreferrer" : undefined}
                      className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#1B365D]/15 bg-[#FAF8F5]/80 px-4 text-xs font-semibold text-[#1B365D] transition hover:bg-[#FAF8F5]"
                    >
                      Cómo unirme
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CurvedSeparator fill="#EEF3F0" />

      {/* Nueva guía: ¿Cómo es una visita? */}
      <section aria-labelledby="como-es-visita" className="bg-[#EEF3F0] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase">Tu primera vez</p>
              <h2 id="como-es-visita" className="mt-2 font-serif text-3xl font-semibold text-[#1F2421] sm:text-4xl">
                ¿Cómo es una visita con nosotros?
              </h2>
              <p className="mt-3 text-base leading-7 text-[#525B56]">
                Queremos que llegues tranquilo. Esto es lo que encontrarás cada{" "}
                <strong className="font-semibold text-[#1F2421]">
                  {sunday ? `${sunday.day.toLowerCase()} de ${sunday.time}` : "domingo de 9:00 a. m. a 1:00 p. m."}
                </strong>{" "}
                en Av. Samuel Alcázar 348, Rímac.
              </p>
            </div>
            {siteConfig.mapsUrl && (
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
              >
                <MapPin className="size-4 text-[#C88A36]" aria-hidden="true" />
                Cómo llegar en Google Maps
              </a>
            )}
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visitGuideSteps.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.step}
                  className="flex flex-col justify-between rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex size-11 items-center justify-center rounded-2xl bg-[#EEF3F0] text-[#4A6B5D]">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-serif text-xl font-semibold text-[#C88A36]">{item.step}</span>
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-[#1F2421]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#525B56]">{item.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CurvedSeparator fill="#FAF8F5" />

      <section aria-labelledby="momentos-compartidos" className="bg-[#FAF8F5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C88A36] uppercase">Vida compartida</p>
              <h2 id="momentos-compartidos" className="mt-3 font-serif text-3xl font-semibold text-[#1F2421] sm:text-4xl">
                Momentos de nuestra comunidad y testimonios
              </h2>
            </div>
            <Link
              href="/contacto"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#EEF3F0] px-5 text-sm font-semibold text-[#1B365D] transition hover:bg-[#E8EEF5]"
            >
              Ven a conocernos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-9 grid auto-rows-[minmax(13rem,auto)] gap-4 md:grid-cols-12">
            <article className="relative min-h-[22rem] overflow-hidden rounded-3xl bg-[#1B365D] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)] md:col-span-7 md:row-span-2">
              <Image
                src={moments[0].src} unoptimized={isRemoteImage(moments[0].src)}
                alt={moments[0].alt}
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/85 via-[#1B365D]/15 to-transparent" />
              <div className="absolute right-6 bottom-6 left-6 text-[#FAF8F5]">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#C88A36] uppercase">Encuentros en el Rímac</p>
                <h3 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">Un espacio para orar y compartir</h3>
              </div>
            </article>

            {stories.length > 0 ? (
              stories.slice(0, 3).map((story, index) => (
                <blockquote
                  key={story.id}
                  className={`rounded-3xl p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] ${
                    index === 0 ? "bg-[#EEF3F0] md:col-span-5" : index === 1 ? "bg-[#E8EEF5] md:col-span-5" : "bg-[#F2EFE9] md:col-span-5"
                  }`}
                >
                  <p className="font-serif text-lg leading-7 text-[#1B365D]">“{story.body}”</p>
                  <footer className="mt-4 text-xs font-semibold tracking-wide text-[#4A6B5D]">
                    {story.authorName || "Miembro de la comunidad"}
                  </footer>
                </blockquote>
              ))
            ) : (
              <>
                <article className="relative min-h-[13rem] overflow-hidden rounded-3xl bg-[#EEF3F0] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] md:col-span-5">
                  <Image
                    src={moments[2].src} unoptimized={isRemoteImage(moments[2].src)}
                    alt={moments[2].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </article>
                <article className="flex flex-col justify-between rounded-3xl bg-[#E8EEF5] p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] md:col-span-5">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">Testimonios</p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1B365D]">
                      Compartimos solo historias autorizadas
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#525B56]">
                      Cuando haya testimonios aprobados con consentimiento para publicar, aparecerán aquí. La oración es gratuita y la colaboración es voluntaria.
                    </p>
                  </div>
                  <Link
                    href="/peticiones"
                    className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-[#4A6B5D] px-5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
                  >
                    Pedir oración <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </article>
              </>
            )}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {moments.map((moment) => (
              <figure
                key={moment.src}
                className="group relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#1B365D]/10 bg-[#F2EFE9] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]"
              >
                <Image
                  src={moment.src} unoptimized={isRemoteImage(moment.src)}
                  alt={moment.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="sr-only">{moment.alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CurvedSeparator fill="#1B365D" />
    </>
  );
}
