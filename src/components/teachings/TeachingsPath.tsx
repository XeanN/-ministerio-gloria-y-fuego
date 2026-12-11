"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Circle, Clock, Compass, Heart, Sparkles, Users } from "lucide-react";
import {
  extractScriptureHint,
  getWeeklyApplicationSteps,
  inferStudyFocus,
  type StudyTheme,
} from "@/lib/content/study-helpers";
import { readCompletedTeachings, toggleCompletedTeaching } from "@/lib/content/teaching-progress";

export type TeachingPostItem = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  body: string;
  /** Categoría elegida en /admin/contenido (null = se deduce del texto). */
  category: string | null;
  publishedAt: string | null;
};

type TeachingFocus = "Todos" | StudyTheme;
type CompletionFilter = "todas" | "pendientes" | "completadas";

const focusFilters: readonly TeachingFocus[] = [
  "Todos",
  "Fundamentos de Fe",
  "Oración",
  "Familia",
  "Vida Cristiana",
];

const growthStages = [
  {
    step: "01",
    level: "Nivel inicial",
    focus: "Fundamentos de Fe" as const,
    icon: BookOpen,
    title: "Fundamentos de Fe",
    description: "Conoce quién es Jesús, la gracia de Dios y cómo caminar con seguridad en las Escrituras.",
    tone: "bg-[#E8EEF5]",
  },
  {
    step: "02",
    level: "Vida devocional",
    focus: "Oración" as const,
    icon: Sparkles,
    title: "Oración",
    description: "Aprende a conversar con Dios cada día, interceder por otros y descansar en Su paz.",
    tone: "bg-[#EEF3F0]",
  },
  {
    step: "03",
    level: "Hogar cristiano",
    focus: "Familia" as const,
    icon: Users,
    title: "Familia",
    description: "Principios prácticos para cuidar el hogar, criar en la fe y fortalecer el perdón.",
    tone: "bg-[#F2EFE9]",
  },
  {
    step: "04",
    level: "Madurez diaria",
    focus: "Vida Cristiana" as const,
    icon: Compass,
    title: "Vida Cristiana",
    description: "Cómo reflejar el carácter de Cristo en el trabajo, los estudios y el servicio a la comunidad.",
    tone: "bg-[#FAF8F5]",
  },
] as const;

function estimateReadingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.ceil(words / 180));
}

export function TeachingsPath({ posts }: { posts: TeachingPostItem[] }) {
  const [selectedFocus, setSelectedFocus] = useState<TeachingFocus>("Todos");
  const [completionFilter, setCompletionFilter] = useState<CompletionFilter>("todas");
  const [completedSlugs, setCompletedSlugs] = useState<string[]>([]);

  useEffect(() => {
    setCompletedSlugs(readCompletedTeachings());
  }, []);

  function handleToggleComplete(slug: string) {
    setCompletedSlugs((prev) => toggleCompletedTeaching(slug, prev));
  }

  const completedCount = useMemo(
    () => posts.filter((post) => completedSlugs.includes(post.slug)).length,
    [posts, completedSlugs],
  );

  const stageCounts = useMemo(() => {
    const map: Record<StudyTheme, { total: number; done: number }> = {
      "Fundamentos de Fe": { total: 0, done: 0 },
      Oración: { total: 0, done: 0 },
      Familia: { total: 0, done: 0 },
      "Vida Cristiana": { total: 0, done: 0 },
    };
    for (const post of posts) {
      const focus = inferStudyFocus(post);
      map[focus].total += 1;
      if (completedSlugs.includes(post.slug)) map[focus].done += 1;
    }
    return map;
  }, [posts, completedSlugs]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesFocus = selectedFocus === "Todos" || inferStudyFocus(post) === selectedFocus;
      const isDone = completedSlugs.includes(post.slug);
      const matchesStatus =
        completionFilter === "todas" ||
        (completionFilter === "completadas" && isDone) ||
        (completionFilter === "pendientes" && !isDone);
      return matchesFocus && matchesStatus;
    });
  }, [posts, selectedFocus, completionFilter, completedSlugs]);

  const progressPct = posts.length > 0 ? Math.round((completedCount / posts.length) * 100) : 0;

  return (
    <>
      {/* Encabezado */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F2EFE9]/75 to-[#EEF3F0]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_84%_18%,rgba(200,138,54,0.16),transparent_44%),radial-gradient(ellipse_at_12%_88%,rgba(74,107,93,0.12),transparent_46%)]"
        />

        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20 lg:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase backdrop-blur-md">
                <Compass className="size-4 text-[#C88A36]" aria-hidden />
                Ruta de crecimiento espiritual
              </p>
              <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] font-semibold text-[#1F2421] sm:text-5xl">
                Enseñanzas y estudios para crecer paso a paso
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[#525B56] sm:text-lg">
                Lecturas bíblicas, devocionales y series formativas con seguimiento personal en tu dispositivo para aplicar la Palabra cada semana.
              </p>
            </div>

            {posts.length > 0 && (
              <div className="w-full max-w-sm rounded-3xl border border-[#1B365D]/12 bg-[#FAF8F5]/90 p-5 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] backdrop-blur-md">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="tracking-wider text-[#4A6B5D] uppercase">Tu progreso de estudio</span>
                  <span className="text-[#1B365D]">
                    {completedCount} de {posts.length} leídas
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-[#F2EFE9]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#4A6B5D] to-[#C88A36] transition-all duration-500"
                    style={{ width: `${Math.max(4, progressPct)}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-[#525B56]">
                  {completedCount === posts.length
                    ? "¡Completaste todas las lecciones publicadas!"
                    : "Marca cada estudio como leído para llevar tu avance semanal."}
                </p>
              </div>
            )}
          </div>

          {/* Ruta visual de 4 etapas */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {growthStages.map((stage) => {
              const Icon = stage.icon;
              const isSelected = selectedFocus === stage.focus;
              const counts = stageCounts[stage.focus];
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setSelectedFocus(isSelected ? "Todos" : stage.focus)}
                  className={`flex min-h-48 cursor-pointer flex-col justify-between rounded-3xl border p-6 text-left shadow-[0_10px_40px_-15px_rgba(27,54,93,0.10)] transition duration-300 hover:-translate-y-1 ${stage.tone} ${
                    isSelected ? "border-[#1B365D] ring-2 ring-[#1B365D]/20" : "border-[#1B365D]/10"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex size-10 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#4A6B5D] shadow-sm">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="rounded-full bg-[#FAF8F5]/80 px-2.5 py-1 text-[11px] font-semibold text-[#1B365D]">
                        {stage.step} · {stage.level}
                      </span>
                    </div>
                    <h2 className="mt-4 font-serif text-xl font-semibold text-[#1F2421]">{stage.title}</h2>
                    <p className="mt-2 text-xs leading-6 text-[#525B56]">{stage.description}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[11px] font-semibold tracking-wider text-[#1B365D] uppercase">
                    <span>{isSelected ? "Mostrando enfoque" : "Explorar enfoque"}</span>
                    {counts.total > 0 && (
                      <span className="text-[#4A6B5D]">
                        {counts.done}/{counts.total}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Separador curvo hacia Arena Suave */}
      <div aria-hidden className="-mt-1 bg-[#EEF3F0] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,26 C420,76 1020,0 1440,42 L1440,72 L0,72 Z" className="fill-[#F2EFE9]" />
        </svg>
      </div>

      {/* Filtros y tarjetas editoriales */}
      <section aria-label="Listado de enseñanzas" className="bg-[#F2EFE9] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div role="tablist" aria-label="Filtrar enseñanzas por enfoque" className="flex flex-wrap gap-2">
              {focusFilters.map((focus) => {
                const active = selectedFocus === focus;
                return (
                  <button
                    key={focus}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedFocus(focus)}
                    className={`min-h-11 cursor-pointer rounded-full px-5 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? "bg-[#1B365D] text-[#FAF8F5] shadow-sm"
                        : "border border-[#1B365D]/12 bg-[#FAF8F5] text-[#525B56] hover:bg-[#EEF3F0] hover:text-[#1B365D]"
                    }`}
                  >
                    {focus}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {posts.length > 0 && (
                <div className="inline-flex rounded-full border border-[#1B365D]/12 bg-[#FAF8F5] p-1">
                  {(
                    [
                      ["todas", "Todas"],
                      ["pendientes", "Por leer"],
                      ["completadas", "Completadas"],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setCompletionFilter(value)}
                      className={`min-h-9 cursor-pointer rounded-full px-3.5 text-xs font-semibold transition ${
                        completionFilter === value
                          ? "bg-[#4A6B5D] text-[#FAF8F5]"
                          : "text-[#525B56] hover:text-[#1B365D]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}

              <Link
                href="/biblia"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#EEF3F0] px-5 text-xs font-semibold text-[#385448] transition hover:bg-[#4A6B5D] hover:text-[#FAF8F5] sm:text-sm"
              >
                <BookOpen className="size-4" aria-hidden />
                Abrir Biblia RVR1960
              </Link>
            </div>
          </div>

          {filteredPosts.length > 0 ? (
            <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post, index) => {
                const lessonNum = String(index + 1).padStart(2, "0");
                const weekly = getWeeklyApplicationSteps(post);
                const readMins = estimateReadingMinutes(post.body);
                const scripture = extractScriptureHint(`${post.title} ${post.excerpt ?? ""} ${post.body}`);
                const bibleHref = scripture ? `/biblia?ref=${encodeURIComponent(scripture)}` : "/biblia";
                const isCompleted = completedSlugs.includes(post.slug);

                return (
                  <article
                    key={post.id}
                    className={`group flex flex-col justify-between rounded-3xl border bg-[#FAF8F5] p-7 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)] ${
                      isCompleted ? "border-[#4A6B5D]/40" : "border-[#1B365D]/10"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded-full bg-[#1B365D]/10 px-3 py-1 text-xs font-semibold text-[#1B365D]">
                          Lección {lessonNum}
                        </span>
                        <div className="flex items-center gap-2">
                          {isCompleted && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF3F0] px-2.5 py-1 text-[11px] font-semibold text-[#385448]">
                              <CheckCircle2 className="size-3.5 text-[#4A6B5D]" aria-hidden />
                              Leída
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 text-xs text-[#525B56]">
                            <Clock className="size-3.5 text-[#C88A36]" aria-hidden />
                            {readMins} min
                          </span>
                        </div>
                      </div>

                      <p className="mt-4 text-xs font-semibold tracking-wider text-[#4A6B5D] uppercase">
                        {weekly.focus}
                      </p>
                      <h2 className="mt-1.5 font-serif text-2xl leading-snug font-semibold text-[#1F2421] group-hover:text-[#1B365D]">
                        <Link href={`/ensenanzas/${post.slug}`}>{post.title}</Link>
                      </h2>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#525B56]">
                        {post.excerpt || post.body}
                      </p>

                      {scripture && (
                        <div className="mt-4 rounded-2xl bg-[#EEF3F0] px-4 py-2.5 text-xs font-semibold text-[#385448]">
                          Cita clave: {scripture}
                        </div>
                      )}

                      <div className="mt-4 rounded-2xl border border-[#1B365D]/8 bg-[#F2EFE9]/75 p-3.5">
                        <p className="text-[11px] font-semibold tracking-wider text-[#B07628] uppercase">
                          Llévalo a tu semana
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#525B56]">{weekly.steps[0]}</p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3 border-t border-[#1B365D]/8 pt-4">
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={bibleHref}
                          className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[#4A6B5D] hover:underline"
                        >
                          <BookOpen className="size-3.5" aria-hidden />
                          {scripture ? `Leer ${scripture}` : "Ir a /biblia"}
                        </Link>
                        <Link
                          href={`/ensenanzas/${post.slug}`}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#F2EFE9] px-4 text-xs font-semibold text-[#1B365D] transition group-hover:bg-[#1B365D] group-hover:text-[#FAF8F5]"
                        >
                          Leer estudio
                          <ArrowRight className="size-3.5" aria-hidden />
                        </Link>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleToggleComplete(post.slug)}
                        aria-pressed={isCompleted}
                        className={`flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border text-xs font-semibold transition ${
                          isCompleted
                            ? "border-[#4A6B5D]/30 bg-[#EEF3F0] text-[#385448] hover:bg-[#4A6B5D]/15"
                            : "border-[#1B365D]/12 bg-[#FAF8F5] text-[#525B56] hover:border-[#4A6B5D]/40 hover:text-[#1B365D]"
                        }`}
                      >
                        {isCompleted ? (
                          <>
                            <CheckCircle2 className="size-4 text-[#4A6B5D]" aria-hidden />
                            Completada (clic para desmarcar)
                          </>
                        ) : (
                          <>
                            <Circle className="size-4 text-[#C88A36]" aria-hidden />
                            Marcar como leída
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-9 rounded-3xl border border-dashed border-[#4A6B5D]/30 bg-[#FAF8F5] p-8 text-center sm:p-12">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase">
                Estudios en preparación
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1F2421]">
                {posts.length === 0
                  ? "Pronto publicaremos las primeras lecciones de la ruta"
                  : `No hay lecciones en esta vista ("${selectedFocus}")`}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#525B56]">
                Nuestro equipo pastoral prepara estudios claros sobre Fundamentos de Fe, Oración, Familia y Vida Cristiana. Mientras tanto, explora la Biblia RVR1960 o envíanos tu motivo de oración.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {posts.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFocus("Todos");
                      setCompletionFilter("todas");
                    }}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
                  >
                    Ver todas las enseñanzas
                  </button>
                )}
                <Link
                  href="/biblia"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
                >
                  <BookOpen className="size-4" aria-hidden />
                  Leer la Biblia RVR1960
                </Link>
                <Link
                  href="/peticiones"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#EEF3F0] px-6 text-sm font-semibold text-[#1B365D] transition hover:bg-[#FAF8F5]"
                >
                  <Heart className="size-4 text-[#C88A36]" aria-hidden />
                  Pedir oración
                </Link>
              </div>
            </div>
          )}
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
