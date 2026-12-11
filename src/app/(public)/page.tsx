import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, HandHeart, HeartHandshake, MapPin, Radio, Sparkles, Users } from "lucide-react";
import { Hero } from "@/components/hero/Hero";
import { CommunityVideoPlayer } from "@/components/media/CommunityVideoPlayer";
import { siteConfig } from "@/lib/site";
import { formatSchedule, formatScheduleStart } from "@/features/admin-settings/fields";
import { getPublicSchedule } from "@/lib/content/settings";
import { getSectionImages } from "@/lib/content/section-images";
import { isRemoteImage } from "@/lib/media/r2-public-url";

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
  const [[mainSchedule], images] = await Promise.all([getPublicSchedule(), getSectionImages()]);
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

      {/* Sección 2: Así vivimos nuestra comunidad (Bento-Grid) */}
      <section aria-labelledby="vida-ministerio" className="relative overflow-hidden bg-[#FAF8F5]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(200,138,54,0.11),transparent_44%),radial-gradient(ellipse_at_88%_82%,rgba(74,107,93,0.10),transparent_46%)]"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#4A6B5D] uppercase">Momentos compartidos</p>
              <h2 id="vida-ministerio" className="mt-2 max-w-2xl font-serif text-3xl font-semibold text-[#1F2421] sm:text-4xl">
                Así vivimos nuestra comunidad
              </h2>
            </div>
            <Link
              href="/comunidad"
              className="group inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#F2EFE9]/80 px-5 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"
            >
              Conocer más de la comunidad
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {/* Bloque principal de video con portada elegante */}
            <div className="lg:col-span-7">
              <CommunityVideoPlayer
                src={process.env.NEXT_PUBLIC_COMMUNITY_VIDEO_URL ?? "/images/comunidad-gloria-y-fuego.mp4"}
                poster={images.homeVideoPoster}
                title="Un momento de oración y adoración"
                caption="Encuentros presenciales llenos de paz y unidad en Lima"
              />
            </div>

            {/* Bloque derecho superior: cita de comunidad en Marino Sereno */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-5">
              <blockquote className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-3xl bg-[#1B365D] p-7 text-[#FAF8F5] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.22)] sm:p-8">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-12 -right-12 size-44 rounded-full bg-[#C88A36]/20 blur-2xl"
                />
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#FAF8F5]/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#C88A36]">
                  <Sparkles className="size-3.5" aria-hidden />
                  Corazón de la casa
                </span>
                <p className="mt-6 font-serif text-2xl leading-snug font-medium text-[#FAF8F5] sm:text-[1.65rem]">
                  “La oración es gratuita. La colaboración es voluntaria. La comunidad es para todos.”
                </p>
                <footer className="mt-6 flex items-center justify-between border-t border-[#FAF8F5]/15 pt-4 text-xs text-[#FAF8F5]/75">
                  <span>Ministerio Gloria y Fuego · Lima</span>
                  <Link href="/peticiones" className="font-semibold text-[#C88A36] hover:underline">
                    Pedir oración →
                  </Link>
                </footer>
              </blockquote>

              <div className="grid grid-cols-2 gap-5">
                <figure className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#F2EFE9] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]">
                  <Image
                    src={images.homeGallery1} unoptimized={isRemoteImage(images.homeGallery1)}
                    alt="Hermanos compartiendo un tiempo de oración juntos"
                    fill
                    sizes="(max-width: 1024px) 48vw, 22vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </figure>
                <figure className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#F2EFE9] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]">
                  <Image
                    src={images.homeGallery2} unoptimized={isRemoteImage(images.homeGallery2)}
                    alt="Reunión dominical del Ministerio Gloria y Fuego"
                    fill
                    sizes="(max-width: 1024px) 48vw, 22vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </figure>
              </div>
            </div>

            {/* Fila inferior del Bento-Grid: foto amplia + cita bíblica en Salvia + foto detalle */}
            <figure className="group relative min-h-64 overflow-hidden rounded-3xl bg-[#F2EFE9] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] lg:col-span-5">
              <Image
                src={images.homeGallery3} unoptimized={isRemoteImage(images.homeGallery3)}
                alt="Momento de adoración y unidad en el Rímac"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/70 via-transparent to-transparent"
              />
              <figcaption className="absolute right-4 bottom-4 left-4 rounded-2xl border border-[#FAF8F5]/25 bg-[#FAF8F5]/85 px-4 py-3 text-xs font-medium text-[#1F2421] backdrop-blur-md">
                Alabanza, Palabra y oración en un ambiente cercano y respetuoso.
              </figcaption>
            </figure>

            <blockquote className="flex flex-col justify-between rounded-3xl border border-[#4A6B5D]/15 bg-[#EEF3F0] p-7 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.10)] lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">Palabra que acompaña</p>
              <p className="mt-4 font-serif text-xl leading-relaxed text-[#1F2421] italic">
                “Porque donde están dos o tres congregados en mi nombre, allí estoy yo en medio de ellos.”
              </p>
              <footer className="mt-5 flex items-center justify-between text-xs font-semibold text-[#385448]">
                <span>Mateo 18:20</span>
                <Link href="/biblia" className="text-[#1B365D] hover:underline">
                  Leer la Biblia →
                </Link>
              </footer>
            </blockquote>

            <figure className="group relative min-h-64 overflow-hidden rounded-3xl bg-[#F2EFE9] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] lg:col-span-3">
              <Image
                src={images.homeCommunity} unoptimized={isRemoteImage(images.homeCommunity)}
                alt="Encuentro comunitario del Ministerio Gloria y Fuego"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Separador curvo suave hacia Verde Salvia Muy Claro */}
      <div aria-hidden className="-mt-1 bg-[#FAF8F5] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,22 C460,72 980,8 1440,46 L1440,72 L0,72 Z" className="fill-[#EEF3F0]" />
        </svg>
      </div>

      {/* Sección 3: Fe en familia (Editorial 50/50 asimétrico con copy definitivo) */}
      <section aria-labelledby="familia" className="relative overflow-hidden bg-[#EEF3F0]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_15%,rgba(200,138,54,0.12),transparent_42%),radial-gradient(ellipse_at_85%_85%,rgba(27,54,93,0.08),transparent_48%)]"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-12">
          <div className="relative mx-auto w-full max-w-[490px] lg:max-w-none">
            <div className="relative aspect-[4/4.2] overflow-hidden rounded-3xl border border-[#FAF8F5]/80 bg-[#F2EFE9] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)]">
              <Image
                src={images.homeFamilies} unoptimized={isRemoteImage(images.homeFamilies)}
                alt="Familias y niños compartiendo en las reuniones del Ministerio Gloria y Fuego en el Rímac"
                fill
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -right-2 -bottom-6 hidden w-44 overflow-hidden rounded-2xl border-2 border-[#FAF8F5] bg-[#F2EFE9] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.22)] sm:block">
              <div className="relative aspect-[4/3]">
                <Image
                  src={images.homeFamilyEncounter} unoptimized={isRemoteImage(images.homeFamilyEncounter)}
                  alt="Encuentro familiar en la casa de oración"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="absolute top-4 left-4 rounded-full border border-[#FAF8F5]/60 bg-[#FAF8F5]/88 px-4 py-2 text-xs font-semibold tracking-wide text-[#1B365D] shadow-[0_10px_30px_-12px_rgba(27,54,93,0.18)] backdrop-blur-md">
              Niños · Jóvenes · Familias
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4A6B5D] uppercase">Para cada generación</p>
            <h2 id="familia" className="max-w-xl font-serif text-3xl leading-tight font-semibold text-[#1F2421] sm:text-4xl">
              Un espacio para vivir la fe en familia
            </h2>
            <p className="max-w-xl text-base leading-8 text-[#525B56]">
              Niños, jóvenes, padres y abuelos tienen un lugar preparado en nuestra casa. Te invitamos a compartir nuestras reuniones presenciales en{" "}
              <strong className="font-semibold text-[#1F2421]">Av. Samuel Alcázar 348, Rímac</strong>, donde cada domingo celebramos juntos con alegría, música y enseñanza bíblica clara para toda la familia.
            </p>

            <div className="grid gap-3 rounded-2xl border border-[#1B365D]/10 bg-[#FAF8F5]/80 p-5 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.10)] backdrop-blur-md sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#1B365D]/10 text-[#1B365D]">
                  <Calendar className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#4A6B5D] uppercase">Reunión dominical</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#1F2421]">{formatSchedule(mainSchedule, ", ")}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#C88A36]/15 text-[#B07628]">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#4A6B5D] uppercase">Dirección</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#1F2421]">Av. Samuel Alcázar 348, Rímac</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contacto"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] shadow-[0_10px_30px_-12px_rgba(27,54,93,0.4)] transition hover:-translate-y-0.5 hover:bg-[#284875]"
              >
                Cómo llegar
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
              <Link
                href="/actividades"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#1B365D]/18 bg-[#FAF8F5]/85 px-6 text-sm font-semibold text-[#1B365D] transition hover:bg-[#FAF8F5]"
              >
                Ver actividades
              </Link>
            </div>
          </div>
        </div>
      </section>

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
