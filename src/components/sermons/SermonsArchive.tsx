"use client";
// Archivo de prédicas: hero con prédica destacada, filtros por tema, buscador y grilla de tarjetas.
// Consume: SermonCard, SermonModal, sermons-types. Provee la página completa /predicas.

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Lightbulb,
  Play,
  Radio,
  Search,
  Share2,
  User,
  X,
} from "lucide-react";
import { getSermonStudyGuide, inferSermonTheme } from "@/lib/content/study-helpers";
import { SermonCard } from "./SermonCard";
import { SermonModal } from "./SermonModal";
import { isRemoteImage } from "@/lib/media/r2-public-url";
import {
  SERMON_THEMES,
  sermonShareUrl,
  type SermonListItem,
  type SermonTheme,
} from "./sermons-types";

export type { SermonListItem };

export function SermonsArchive({
  sermons,
  facebookUrl,
  scheduleLabel,
  featuredImage,
  visitImage,
  cardImage,
}: {
  sermons: SermonListItem[];
  facebookUrl: string | null;
  /** Horario principal ya formateado (desde /admin/configuracion o site.ts). */
  scheduleLabel: string;
  /** Imágenes de la sección (R2 desde /admin/configuracion o las de /public/images). */
  featuredImage: string;
  visitImage: string;
  cardImage: string;
}) {
  const [selectedTheme, setSelectedTheme] = useState<SermonTheme>("Todos");
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"recent" | "oldest">("recent");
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

  const themeCounts = useMemo(() => {
    const counts: Record<SermonTheme, number> = {
      Todos: sermons.length,
      Oración: 0,
      "Fe y Esperanza": 0,
      Familia: 0,
      "Palabra Viva": 0,
    };
    for (const item of sermons) {
      counts[inferSermonTheme(item)] += 1;
    }
    return counts;
  }, [sermons]);

  const filteredSermons = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = sermons.filter((sermon) => {
      const matchesTheme =
        selectedTheme === "Todos" || inferSermonTheme(sermon) === selectedTheme;
      const matchesQuery =
        !q ||
        sermon.title.toLowerCase().includes(q) ||
        (sermon.speaker ?? "").toLowerCase().includes(q) ||
        (sermon.scripture ?? "").toLowerCase().includes(q) ||
        (sermon.description ?? "").toLowerCase().includes(q);
      return matchesTheme && matchesQuery;
    });
    return sortOrder === "oldest" ? [...list].reverse() : list;
  }, [sermons, selectedTheme, query, sortOrder]);

  const featuredGuide = featured ? getSermonStudyGuide(featured) : null;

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
              {/* Video o imagen destacada */}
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
                      src={featured.coverUrl || featuredImage} unoptimized={isRemoteImage(featured.coverUrl || featuredImage)}
                      alt={featured.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Metadatos y acciones */}
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase backdrop-blur-md">
                    Última prédica destacada
                  </span>
                  {featuredGuide && (
                    <span className="rounded-full bg-[#C88A36]/15 px-3 py-1.5 text-xs font-semibold text-[#8A5A19]">
                      Serie · {featuredGuide.theme}
                    </span>
                  )}
                </div>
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
                        timeZone: "America/Lima",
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
                {featuredGuide && (
                  <div className="rounded-2xl border border-[#1B365D]/10 bg-[#FAF8F5]/85 p-4 backdrop-blur-md">
                    <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#4A6B5D] uppercase">
                      <Lightbulb className="size-3.5 text-[#C88A36]" aria-hidden />
                      Enfoque clave del mensaje
                    </p>
                    <p className="mt-1.5 text-sm leading-6 text-[#1F2421]">{featuredGuide.keyPoints[0]}</p>
                  </div>
                )}
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href={`/predicas/${featured.slug}`}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] shadow-[0_12px_30px_-12px_rgba(27,54,93,0.4)] transition hover:bg-[#284875]"
                  >
                    <Play className="size-4 fill-current text-[#C88A36]" aria-hidden />
                    Ver guía y preguntas
                  </Link>
                  <Link
                    href={
                      featured.scripture
                        ? `/biblia?ref=${encodeURIComponent(featured.scripture)}`
                        : "/biblia"
                    }
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#1B365D]/18 bg-[#FAF8F5]/85 px-6 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"
                  >
                    <BookOpen className="size-4 text-[#4A6B5D]" aria-hidden />
                    Leer pasaje en la Biblia
                  </Link>
                  <a
                    href={sermonShareUrl(featured)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#4A6B5D]/20 bg-[#EEF3F0] px-5 text-sm font-semibold text-[#385448] transition hover:bg-[#4A6B5D] hover:text-[#FAF8F5]"
                  >
                    <Share2 className="size-4" aria-hidden />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ) : (
            /* Estado vacío */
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
                  src={visitImage} unoptimized={isRemoteImage(visitImage)}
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
                  {scheduleLabel} · Av. Samuel Alcázar 348, Rímac
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <div aria-hidden className="-mt-1 bg-[#EEF3F0] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,26 C420,76 1020,0 1440,42 L1440,72 L0,72 Z" className="fill-[#F2EFE9]" />
        </svg>
      </div>

      {/* Filtros y grilla */}
      <section aria-label="Archivo de prédicas" className="bg-[#F2EFE9] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Barra de filtros */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div role="tablist" aria-label="Filtrar prédicas por serie o tema" className="flex flex-wrap gap-2">
              {SERMON_THEMES.map((theme) => {
                const active = selectedTheme === theme;
                return (
                  <button
                    key={theme}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedTheme(theme)}
                    className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? "bg-[#1B365D] text-[#FAF8F5] shadow-sm"
                        : "border border-[#1B365D]/12 bg-[#FAF8F5] text-[#525B56] hover:bg-[#EEF3F0] hover:text-[#1B365D]"
                    }`}
                  >
                    <span>{theme}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[11px] ${active ? "bg-[#FAF8F5]/20 text-[#FAF8F5]" : "bg-[#F2EFE9] text-[#525B56]"}`}>
                      {themeCounts[theme]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex min-h-11 w-full items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5] px-4 sm:w-72">
                <Search className="size-4 shrink-0 text-[#525B56]" aria-hidden />
                <label htmlFor="buscar-predica" className="sr-only">Buscar prédica</label>
                <input
                  id="buscar-predica"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar título, pasaje o predicador..."
                  className="w-full bg-transparent text-sm text-[#1F2421] outline-none placeholder:text-[#525B56]"
                />
                {query && (
                  <button type="button" onClick={() => setQuery("")} aria-label="Limpiar búsqueda"
                    className="flex size-7 cursor-pointer items-center justify-center rounded-full text-[#525B56] hover:bg-[#F2EFE9]">
                    <X className="size-3.5" />
                  </button>
                )}
              </div>
              <label className="sr-only" htmlFor="orden-predicas">Ordenar prédicas</label>
              <select
                id="orden-predicas"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as "recent" | "oldest")}
                className="min-h-11 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5] px-4 text-xs font-semibold text-[#1B365D] outline-none focus-visible:ring-2 focus-visible:ring-[#4A6B5D] sm:text-sm"
              >
                <option value="recent">Más recientes</option>
                <option value="oldest">Más antiguas</option>
              </select>
            </div>
          </div>

          {sermons.length > 0 && (
            <p className="mt-4 text-xs font-medium text-[#525B56]">
              Mostrando{" "}
              <strong className="font-semibold text-[#1F2421]">{filteredSermons.length}</strong>{" "}
              de {sermons.length} prédicas
            </p>
          )}

          {/* Grid o estado vacío */}
          {filteredSermons.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSermons.map((sermon) => (
                <SermonCard key={sermon.id} sermon={sermon} onPlay={setModalSermon} fallbackImage={cardImage} />
              ))}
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
                {sermons.length > 0 && (
                  <button
                    type="button"
                    onClick={() => { setSelectedTheme("Todos"); setQuery(""); }}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
                  >
                    Ver todas las prédicas
                  </button>
                )}
                <Link href="/en-vivo" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]">
                  <Radio className="size-4" aria-hidden />
                  Ir a En Vivo
                </Link>
                <Link href="/biblia" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#EEF3F0] px-6 text-sm font-semibold text-[#1B365D] transition hover:bg-[#FAF8F5]">
                  <BookOpen className="size-4" aria-hidden />
                  Abrir Biblia RVR1960
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <div aria-hidden className="-mt-1 bg-[#F2EFE9] leading-none">
        <svg viewBox="0 0 1440 64" fill="none" className="h-8 w-full sm:h-12" preserveAspectRatio="none">
          <path d="M0,32 C360,68 1080,0 1440,36 L1440,64 L0,64 Z" className="fill-[#1B365D]" />
        </svg>
      </div>

      {/* Modal reproductor */}
      {modalSermon && (
        <SermonModal sermon={modalSermon} onClose={() => setModalSermon(null)} />
      )}
    </>
  );
}
