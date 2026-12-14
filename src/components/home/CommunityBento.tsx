// Sección del Home «Así vivimos nuestra comunidad»: galería editable desde /admin/configuracion y video de comunidad.
// Consume: FramedImage, CommunityVideoPlayer, SectionImages. Usado por: app/(public)/page.tsx.

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { FramedImage } from "@/components/media/FramedImage";
import { CommunityVideoPlayer } from "@/components/media/CommunityVideoPlayer";
import type { SectionImages } from "@/features/admin-settings/image-slots";

export function CommunityBento({ images }: { images: SectionImages }) {
  return (
    <>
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
                <Link href="/peticiones" className="-my-3 inline-flex min-h-11 items-center font-semibold text-[#C88A36] hover:underline">
                  Pedir oración →
                </Link>
              </footer>
            </blockquote>

            <div className="grid grid-cols-2 gap-5">
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#F2EFE9] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]">
                <FramedImage
                  src={images.homeGallery1}
                  alt="Hermanos compartiendo un tiempo de oración juntos"
                  sizes="(max-width: 1024px) 48vw, 22vw" className="transition-transform duration-500 group-hover:scale-105"
                  coverWhenLocal
                />
              </figure>
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#F2EFE9] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]">
                <FramedImage
                  src={images.homeGallery2}
                  alt="Reunión dominical del Ministerio Gloria y Fuego"
                  sizes="(max-width: 1024px) 48vw, 22vw" className="transition-transform duration-500 group-hover:scale-105"
                  coverWhenLocal
                />
              </figure>
            </div>
          </div>

          {/* Fila inferior del Bento-Grid: foto amplia + cita bíblica en Salvia + foto detalle */}
          <figure className="group relative min-h-64 overflow-hidden rounded-3xl bg-[#F2EFE9] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] lg:col-span-5">
            <FramedImage
              src={images.homeGallery3}
              alt="Momento de adoración y unidad en el Rímac"
              sizes="(max-width: 1024px) 100vw, 40vw" className="transition-transform duration-500 group-hover:scale-105"
              coverWhenLocal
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
              <Link href="/biblia" className="-my-3 inline-flex min-h-11 items-center text-[#1B365D] hover:underline">
                Leer la Biblia →
              </Link>
            </footer>
          </blockquote>

          <figure className="group relative min-h-64 overflow-hidden rounded-3xl bg-[#F2EFE9] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] lg:col-span-3">
            <FramedImage
              src={images.homeCommunity}
              alt="Encuentro comunitario del Ministerio Gloria y Fuego"
              sizes="(max-width: 1024px) 100vw, 25vw" className="transition-transform duration-500 group-hover:scale-105"
              coverWhenLocal
            />
          </figure>
        </div>
      </div>
    </section>

    </>
  );
}
