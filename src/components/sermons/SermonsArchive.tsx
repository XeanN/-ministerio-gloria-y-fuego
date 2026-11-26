"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Play, Radio, Search, User, X } from "lucide-react";

export type SermonListItem = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  speaker: string | null;
  scripture: string | null;
  publishedAt: string | null;
  videoUrl: string;
  embedUrl: string | null;
};

type SermonTheme = "Todos" | "Oración" | "Fe y Esperanza" | "Familia" | "Palabra Viva";

const themes: readonly SermonTheme[] = [
  "Todos",
  "Oración",
  "Fe y Esperanza",
  "Familia",
  "Palabra Viva",
];

function inferSermonTheme(sermon: SermonListItem): Exclude<SermonTheme, "Todos"> {
  const haystack = `${sermon.title} ${sermon.description ?? ""} ${sermon.scripture ?? ""}`.toLowerCase();
  if (haystack.includes("oraci") || haystack.includes("clamor") || haystack.includes("ayuno")) return "Oración";
  if (haystack.includes("famil") || haystack.includes("hogar") || haystack.includes("matrim") || haystack.includes("niñ")) {
    return "Familia";
  }
  if (haystack.includes("fe") || haystack.includes("esperanza") || haystack.includes("paz") || haystack.includes("gracia")) {
    return "Fe y Esperanza";
  }
  return "Palabra Viva";
}

function estimateSermonTag(sermon: SermonListItem): string {
  return sermon.scripture ? `Cita · ${sermon.scripture}` : "Mensaje dominical";
}

export function SermonsArchive({
  sermons,
  facebookUrl,
}: {
  sermons: SermonListItem[];
  facebookUrl: string | null;
}) {
  const [selectedTheme, setSelectedTheme] = useState<SermonTheme>("Todos");
  const [query, setQuery] = useState("");
  const [modalSermon, setModalSermon] = useState<SermonListItem | null>(null);

  useEffect(() => {
    if (!modalSermon) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setModalSermon(null);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [modalSermon]);

  const featured = sermons[0] ?? null;

  const filteredSermons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sermons.filter((sermon) => {
      const matchesTheme = selectedTheme === "Todos" || inferSermonTheme(sermon) === selectedTheme;
      const matchesQuery =
        !q ||
        sermon.title.toLowerCase().includes(q) ||
        (sermon.speaker ?? "").toLowerCase().includes(q) ||
        (sermon.scripture ?? "").toLowerCase().includes(q) ||
        (sermon.description ?? "").toLowerCase().includes(q);
      return matchesTheme && matchesQuery;
    });
  }, [sermons, selectedTheme, query]);

  return (
    <>
      {/* Hero editorial 50/50 */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F2EFE9]/75 to-[#EEF3F0]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_18%,rgba(200,138,54,0.16),transparent_44%),radial-gradient(ellipse_at_12%_88%,rgba(27,54,93,0.10),transparent_48%)]"
        />

        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20 lg:px-12">
          {featured ? (
            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div className="relative overflow-hidden rounded-3xl border border-[#1B365D]/12 bg-[#1B365D] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.25)]">
                {featured.embedUrl ? (
                  <div className="aspect-video">
                    <iframe
                      src={featured.embedUrl}
                      title={featured.title}
                      className="h-full w-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-video">
                    <Image
                      src="/images/reunion-gloria-y-fuego.jpeg"
                      alt={featured.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase backdrop-blur-md">
                  Última prédica destacada
                </span>
                <h1 className="font-serif text-3xl leading-tight font-semibold text-[#1F2421] sm:text-5xl">
                  {featured.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-[#525B56]">
                  {featured.speaker && (
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#1B365D]">
                      <User className="size-4 text-[#C88A36]" aria-hidden />
                      {featured.speaker}
                    </span>
                  )}
                  {featured.publishedAt && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-4 text-[#4A6B5D]" aria-hidden />
                      {new Date(featured.publishedAt).toLocaleDateString("es-PE", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  )}
                  {featured.scripture && (
                    <span className="rounded-full bg-[#EEF3F0] px-3 py-1 text-xs font-semibold text-[#385448]">
                      {featured.scripture}
                    </span>
                  )}
                </div>
                {featured.description && (
                  <p className="text-base leading-8 text-[#525B56]">{featured.description}</p>
                )}

                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href={`/predicas/${featured.slug}`}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] shadow-[0_12px_30px_-12px_rgba(27,54,93,0.4)] transition hover:bg-[#284875]"
                  >
                    <Play className="size-4 fill-current text-[#C88A36]" aria-hidden />
                    Ver ficha de prédica
                  </Link>
                  <Link
                    href={featured.scripture ? `/biblia?ref=${encodeURIComponent(featured.scripture)}` : "/biblia"}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#1B365D]/18 bg-[#FAF8F5]/85 px-6 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"
                  >
                    <BookOpen className="size-4 text-[#4A6B5D]" aria-hidden />
                    Leer pasaje en la Biblia
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div className="space-y-5">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase backdrop-blur-md">
                  Archivo audiovisual
                </p>
                <h1 className="font-serif text-4xl leading-[1.1] font-semibold text-[#1F2421] sm:text-5xl">
                  Prédicas para escuchar la Palabra en cualquier momento
                </h1>
                <p className="max-w-xl text-base leading-8 text-[#525B56]">
                  Aquí reunimos los mensajes compartidos en nuestra casa de oración. Mientras nuestro equipo sube las próximas grabaciones al archivo, puedes acompañarnos cada domingo en vivo o leer la Biblia RVR1960.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/en-vivo"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
                  >
                    <Radio className="size-4 text-[#C88A36]" aria-hidden />
                    Ir a En Vivo
                  </Link>
                  {facebookUrl && (
                    <a
                      href={facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#1B365D]/18 bg-[#FAF8F5]/85 px-6 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"
                    >
                      Ver videos en Facebook
                      <ArrowRight className="size-4" aria-hidden />
                    </a>
                  )}
                </div>
              </div>

              <div className="relative aspect-video overflow-hidden rounded-3xl border border-[#FAF8F5]/75 bg-[#1B365D] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.22)]">
                <Image
                  src="/images/reunion-gloria-y-fuego.jpeg"
                  alt="Reunión dominical del Ministerio Gloria y Fuego"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/75 via-transparent to-transparent"
                />
                <p className="absolute right-5 bottom-5 left-5 font-serif text-lg font-medium text-[#FAF8F5]">
                  Domingos · 9:00 a. m. – 1:00 p. m. · Av. Samuel Alcázar 348, Rímac
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Separador curvo hacia Arena Suave */}
      <div aria-hidden className="-mt-1 bg-[#EEF3F0] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,26 C420,76 1020,0 1440,42 L1440,72 L0,72 Z" className="fill-[#F2EFE9]" />
        </svg>
      </div>

      {/* Filtros y grilla orgánica */}
      <section aria-label="Archivo de prédicas" className="bg-[#F2EFE9] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div role="tablist" aria-label="Filtrar prédicas por tema" className="flex flex-wrap gap-2">
              {themes.map((theme) => {
                const active = selectedTheme === theme;
                return (
                  <button
                    key={theme}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedTheme(theme)}
                    className={`min-h-11 cursor-pointer rounded-full px-4 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? "bg-[#1B365D] text-[#FAF8F5] shadow-sm"
                        : "border border-[#1B365D]/12 bg-[#FAF8F5] text-[#525B56] hover:bg-[#EEF3F0] hover:text-[#1B365D]"
                    }`}
                  >
                    {theme}
                  </button>
                );
              })}
            </div>

            <div className="flex min-h-11 w-full items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5] px-4 md:w-72">
              <Search className="size-4 shrink-0 text-[#525B56]" aria-hidden />
              <label htmlFor="buscar-predica" className="sr-only">
                Buscar prédica por título, predicador o pasaje
              </label>
              <input
                id="buscar-predica"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar título, pasaje o predicador..."
                className="w-full bg-transparent text-sm text-[#1F2421] outline-none placeholder:text-[#525B56]"
              />
            </div>
          </div>

          {filteredSermons.length > 0 ? (
            <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSermons.map((sermon) => {
                const themeLabel = inferSermonTheme(sermon);
                const bibleHref = sermon.scripture
                  ? `/biblia?ref=${encodeURIComponent(sermon.scripture)}`
                  : "/biblia";
                return (
                  <article
                    key={sermon.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#1B365D]/10 bg-[#FAF8F5] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)]"
                  >
                    <div>
                      <div className="relative aspect-video overflow-hidden bg-[#1B365D]">
                        <Image
                          src="/images/reunion-gloria-y-fuego.jpeg"
                          alt={sermon.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden
                          className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/85 via-[#1B365D]/20 to-transparent"
                        />
                        <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#FAF8F5]/90 px-3 py-1 text-[11px] font-semibold text-[#1B365D] backdrop-blur-md">
                            {themeLabel}
                          </span>
                          <span className="rounded-full bg-[#1B365D]/75 px-3 py-1 text-[11px] font-medium text-[#FAF8F5] backdrop-blur-md">
                            {estimateSermonTag(sermon)}
                          </span>
                        </div>
                        {sermon.embedUrl && (
                          <button
                            type="button"
                            onClick={() => setModalSermon(sermon)}
                            aria-label={`Reproducir ${sermon.title}`}
                            className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#C88A36] text-[#FAF8F5] shadow-lg transition hover:scale-110 hover:bg-[#B07628]"
                          >
                            <Play className="ml-0.5 size-6 fill-current" aria-hidden />
                          </button>
                        )}
                      </div>

                      <div className="p-6">
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#525B56]">
                          {sermon.speaker && <span>{sermon.speaker}</span>}
                          {sermon.publishedAt && (
                            <span>{new Date(sermon.publishedAt).toLocaleDateString("es-PE")}</span>
                          )}
                        </div>
                        <h2 className="mt-2 font-serif text-xl font-semibold text-[#1F2421] group-hover:text-[#1B365D]">
                          <Link href={`/predicas/${sermon.slug}`}>{sermon.title}</Link>
                        </h2>
                        <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-[#525B56]">
                          {sermon.description || "Mensaje bíblico compartido en la comunidad Gloria y Fuego."}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1B365D]/8 px-6 py-4">
                      <Link
                        href={bibleHref}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A6B5D] hover:underline"
                      >
                        <BookOpen className="size-3.5" aria-hidden />
                        {sermon.scripture ? `Leer ${sermon.scripture}` : "Abrir Biblia"}
                      </Link>
                      <Link
                        href={`/predicas/${sermon.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B365D] hover:underline"
                      >
                        Ver detalle
                        <ArrowRight className="size-3.5" aria-hidden />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-9 rounded-3xl border border-dashed border-[#4A6B5D]/30 bg-[#FAF8F5] p-8 text-center sm:p-12">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase">
                Videoteca en preparación
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1F2421]">
                {sermons.length === 0
                  ? "Pronto publicaremos aquí el archivo de prédicas"
                  : "No encontramos prédicas con ese filtro"}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#525B56]">
                {sermons.length === 0
                  ? "Nuestro equipo subirá los mensajes grabados desde el panel editorial. Mientras tanto, acompáñanos en las transmisiones dominicales o estudia la Biblia RVR1960."
                  : "Prueba limpiando el buscador o seleccionando otra categoría temática."}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/en-vivo"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
                >
                  <Radio className="size-4" aria-hidden />
                  Ir a En Vivo
                </Link>
                <Link
                  href="/biblia"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#EEF3F0] px-6 text-sm font-semibold text-[#1B365D] transition hover:bg-[#FAF8F5]"
                >
                  <BookOpen className="size-4" aria-hidden />
                  Abrir Biblia RVR1960
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Modal reproductor de prédica */}
      {modalSermon && modalSermon.embedUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sermon-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141B24]/70 p-4 backdrop-blur-sm"
          onClick={() => setModalSermon(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-3xl border border-[#FAF8F5]/20 bg-[#1B365D] p-4 text-[#FAF8F5] shadow-[0_25px_60px_-15px_rgba(20,27,36,0.6)] sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#C88A36] uppercase">
                  {modalSermon.scripture ?? "Prédica"}
                </p>
                <h3 id="sermon-modal-title" className="mt-1 font-serif text-xl font-semibold sm:text-2xl">
                  {modalSermon.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalSermon(null)}
                aria-label="Cerrar reproductor"
                className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FAF8F5]/12 text-[#FAF8F5] transition hover:bg-[#FAF8F5]/24"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="aspect-video overflow-hidden rounded-2xl bg-[#141B24]">
              <iframe
                src={modalSermon.embedUrl}
                title={modalSermon.title}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={modalSermon.scripture ? `/biblia?ref=${encodeURIComponent(modalSermon.scripture)}` : "/biblia"}
                onClick={() => setModalSermon(null)}
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#FAF8F5]/12 px-4 text-xs font-semibold text-[#FAF8F5] hover:bg-[#FAF8F5]/20"
              >
                <BookOpen className="size-4 text-[#C88A36]" aria-hidden />
                Leer pasaje en /biblia
              </Link>
              <Link
                href={`/predicas/${modalSermon.slug}`}
                onClick={() => setModalSermon(null)}
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#C88A36] px-5 text-xs font-semibold text-[#FAF8F5] hover:bg-[#B07628]"
              >
                Ver ficha completa
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Separador curvo hacia Footer */}
      <div aria-hidden className="-mt-1 bg-[#F2EFE9] leading-none">
        <svg viewBox="0 0 1440 64" fill="none" className="h-8 w-full sm:h-12" preserveAspectRatio="none">
          <path d="M0,32 C360,68 1080,0 1440,36 L1440,64 L0,64 Z" className="fill-[#1B365D]" />
        </svg>
      </div>
    </>
  );
}
