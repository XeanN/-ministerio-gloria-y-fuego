import Link from "next/link";
import { ArrowRight, Baby, BookOpen, LibraryBig, Sparkles, Users } from "lucide-react";
import { ResourcesCatalog, type ResourceImages } from "@/components/resources/ResourcesCatalog";
import { getSectionImages } from "@/lib/content/section-images";
import { CURATED_RESOURCE_SLOTS } from "@/features/admin-settings/image-slots";
import { getPublishedResources } from "@/lib/content/public-data";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Recursos",
  description:
    "Biblioteca de recursos bíblicos por categoría: niños, jóvenes, familias y guías de oración en el Ministerio Gloria y Fuego.",
  path: "/recursos",
});

const collections = [
  {
    href: "/biblia",
    icon: BookOpen,
    eyebrow: "Lectura RVR1960",
    title: "Lee la Biblia",
    text: "Busca un libro, capítulo o pasaje y lee a tu ritmo con tipografía serena.",
    tone: "bg-[#EEF3F0]",
  },
  {
    href: "/juegos",
    icon: Baby,
    eyebrow: "Más Impulso Play",
    title: "Juegos Bíblicos",
    text: "Ruleta de la Fe y Trivia Bíblica por niveles para aprender en familia o grupo.",
    tone: "bg-[#F2EFE9]",
  },
  {
    href: "/ensenanzas",
    icon: Users,
    eyebrow: "Formación",
    title: "Enseñanzas",
    text: "Devocionales y estudios preparados con claridad para toda la semana.",
    tone: "bg-[#E8EEF5]",
  },
  {
    href: "/predicas",
    icon: LibraryBig,
    eyebrow: "Videoteca",
    title: "Prédicas en video",
    text: "Vuelve a escuchar los mensajes dominicales y compártelos con otros.",
    tone: "bg-[#FAF8F5]",
  },
] as const;

export default async function ResourcesPage() {
  const [items, sectionImages] = await Promise.all([getPublishedResources(), getSectionImages()]);
  const resourceImages: ResourceImages = {
    fallback: sectionImages.recursosDefault,
    curated: Object.fromEntries(Object.entries(CURATED_RESOURCE_SLOTS).map(([id, slot]) => [id, sectionImages[slot]])),
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F2EFE9]/70 to-[#EEF3F0]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_18%,rgba(200,138,54,0.16),transparent_44%),radial-gradient(ellipse_at_10%_90%,rgba(74,107,93,0.12),transparent_46%)]"
        />

        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20 lg:px-12">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase backdrop-blur-md">
            <Sparkles className="size-3.5 text-[#C88A36]" aria-hidden />
            Crecer, aprender y compartir
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] font-semibold text-[#1F2421] sm:text-5xl">
            Recursos para cada etapa de tu camino
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[#525B56] sm:text-lg">
            Un espacio luminoso con lectura bíblica, dinámicas interactivas y guías prácticas para niños, jóvenes y familias.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {collections.map(({ href, icon: Icon, eyebrow, title, text, tone }) => (
              <Link
                key={href}
                href={href}
                className={`group flex flex-col justify-between rounded-3xl border border-[#1B365D]/10 ${tone} p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)]`}
              >
                <div>
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#1B365D] shadow-sm">
                    <Icon className="size-6 text-[#4A6B5D]" aria-hidden />
                  </span>
                  <p className="mt-5 text-xs font-semibold tracking-[0.15em] text-[#4A6B5D] uppercase">{eyebrow}</p>
                  <h2 className="mt-1.5 font-serif text-xl font-semibold text-[#1F2421]">{title}</h2>
                  <p className="mt-2 text-sm leading-6 text-[#525B56]">{text}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B365D]">
                  Explorar
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Separador curvo hacia Arena Suave */}
      <div aria-hidden className="-mt-1 bg-[#EEF3F0] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,28 C420,76 1020,0 1440,42 L1440,72 L0,72 Z" className="fill-[#F2EFE9]" />
        </svg>
      </div>

      {/* Catálogo con filtros por categoría */}
      <section aria-labelledby="catalogo-recursos" className="bg-[#F2EFE9] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4A6B5D] uppercase">Explora por audiencia</p>
            <h2 id="catalogo-recursos" className="mt-2 font-serif text-3xl font-semibold text-[#1F2421] sm:text-4xl">
              Biblioteca por categorías
            </h2>
          </div>

          <ResourcesCatalog publishedItems={items} images={resourceImages} />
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
