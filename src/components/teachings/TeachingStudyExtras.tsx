"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, Circle, Compass, Heart } from "lucide-react";
import { readCompletedTeachings, toggleCompletedTeaching } from "@/lib/content/teaching-progress";

export function TeachingStudyExtras({
  slug,
  focus,
  weeklySteps,
  scripture,
}: {
  slug: string;
  focus: string;
  weeklySteps: readonly string[];
  scripture: string | null;
}) {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setCompleted(readCompletedTeachings().includes(slug));
  }, [slug]);

  function handleToggle() {
    const updated = toggleCompletedTeaching(slug, readCompletedTeachings());
    setCompleted(updated.includes(slug));
  }

  const bibleHref = scripture ? `/biblia?ref=${encodeURIComponent(scripture)}` : "/biblia";

  return (
    <div className="mt-8 space-y-6">
      <section
        aria-labelledby="llevalo-semana"
        className="rounded-3xl border border-[#4A6B5D]/18 bg-[#EEF3F0] p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.10)] sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#4A6B5D]">
              <Compass className="size-5 text-[#C88A36]" aria-hidden />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">
                Aplicación práctica · {focus}
              </p>
              <h2 id="llevalo-semana" className="font-serif text-2xl font-semibold text-[#1F2421]">
                Llévalo a tu semana
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={handleToggle}
            aria-pressed={completed}
            className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-semibold transition ${
              completed
                ? "bg-[#4A6B5D] text-[#FAF8F5] shadow-sm"
                : "border border-[#1B365D]/15 bg-[#FAF8F5] text-[#1B365D] hover:bg-[#F2EFE9]"
            }`}
          >
            {completed ? (
              <>
                <CheckCircle2 className="size-4" aria-hidden />
                Lección completada
              </>
            ) : (
              <>
                <Circle className="size-4 text-[#C88A36]" aria-hidden />
                Marcar como leída
              </>
            )}
          </button>
        </div>

        <ol className="mt-5 grid gap-3 sm:grid-cols-3">
          {weeklySteps.map((step, index) => (
            <li
              key={step}
              className="rounded-2xl border border-[#1B365D]/8 bg-[#FAF8F5] p-4 text-sm leading-6 text-[#1F2421]"
            >
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#1B365D] text-xs font-bold text-[#FAF8F5]">
                {index + 1}
              </span>
              <p className="mt-2.5">{step}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-[#4A6B5D]/15 pt-5">
          <Link
            href={bibleHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1B365D] px-5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
          >
            <BookOpen className="size-4 text-[#C88A36]" aria-hidden />
            {scripture ? `Leer ${scripture} en /biblia` : "Leer pasaje en /biblia"}
          </Link>
          <Link
            href="/peticiones"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#FAF8F5] px-5 text-sm font-semibold text-[#1B365D] transition hover:bg-[#F2EFE9]"
          >
            <Heart className="size-4 text-[#C88A36]" aria-hidden />
            Compartir petición de oración
          </Link>
        </div>
      </section>
    </div>
  );
}
