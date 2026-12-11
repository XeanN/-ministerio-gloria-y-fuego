// Sección del Home «Fe en familia»: fotos editables desde /admin/configuracion y horario dominical vigente.
// Consume: FramedImage, SectionImages. Usado por: app/(public)/page.tsx.

import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { FramedImage } from "@/components/media/FramedImage";
import type { SectionImages } from "@/features/admin-settings/image-slots";

export function FamilySection({ images, scheduleLabel }: { images: SectionImages; scheduleLabel: string }) {
  return (
    <>
    {/* Sección 3: Fe en familia (Editorial 50/50 asimétrico con copy definitivo) */}
    <section aria-labelledby="familia" className="relative overflow-hidden bg-[#EEF3F0]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_15%,rgba(200,138,54,0.12),transparent_42%),radial-gradient(ellipse_at_85%_85%,rgba(27,54,93,0.08),transparent_48%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-12">
        <div className="relative mx-auto w-full max-w-[490px] lg:max-w-none">
          <div className="relative aspect-[4/4.2] overflow-hidden rounded-3xl border border-[#FAF8F5]/80 bg-[#F2EFE9] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)]">
            <FramedImage
              src={images.homeFamilies}
              alt="Familias y niños compartiendo en las reuniones del Ministerio Gloria y Fuego en el Rímac"
              sizes="(max-width: 1024px) 92vw, 44vw"
              coverWhenLocal
            />
          </div>

          <div className="absolute -right-2 -bottom-6 hidden w-44 overflow-hidden rounded-2xl border-2 border-[#FAF8F5] bg-[#F2EFE9] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.22)] sm:block">
            <div className="relative aspect-[4/3]">
              <FramedImage
                src={images.homeFamilyEncounter}
                alt="Encuentro familiar en la casa de oración"
                sizes="176px"
                coverWhenLocal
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
                <p className="mt-0.5 text-sm font-semibold text-[#1F2421]">{scheduleLabel}</p>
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

    </>
  );
}
