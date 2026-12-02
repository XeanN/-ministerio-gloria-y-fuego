"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Gamepad2, RotateCcw, Sparkles, XCircle } from "lucide-react";

type Question = {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string | null;
};

const optionLabels = ["A", "B", "C", "D"] as const;

export function Trivia({ title, questions }: { title: string; questions: Question[] }) {
  const [position, setPosition] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const question = questions[position];

  if (questions.length === 0) {
    return (
      <div className="rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-8 text-center shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] sm:p-10">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#EEF3F0] text-[#4A6B5D]">
          <Gamepad2 className="size-7" aria-hidden />
        </span>
        <h2 className="mt-5 font-serif text-2xl font-semibold text-[#1F2421]">Aún no hay preguntas</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[#525B56]">
          El equipo está preparando el contenido para esta actividad. Mientras tanto, puedes jugar la Ruleta de la Fe o nuestra Trivia Bíblica por niveles.
        </p>
        <Link
          href="/juegos"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
        >
          Explorar otros juegos
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    );
  }

  const next = () => {
    if (position + 1 < questions.length) {
      setPosition((current) => current + 1);
      setSelected(null);
    } else {
      setPosition(questions.length);
    }
  };

  if (position >= questions.length || !question) {
    const ratio = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

    return (
      <section
        aria-live="polite"
        className="relative overflow-hidden rounded-3xl border border-[#1B365D]/12 bg-[#FAF8F5] p-8 text-center shadow-[0_20px_50px_-15px_rgba(27,54,93,0.16)] sm:p-12"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-[#C88A36]/14 blur-2xl"
        />

        <span className="relative mx-auto flex size-16 items-center justify-center rounded-full bg-[#EEF3F0] text-[#4A6B5D]">
          <Award className="size-8 text-[#C88A36]" aria-hidden />
        </span>
        <p className="relative mt-5 text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase">
          Actividad completada
        </p>
        <h2 className="relative mt-2 font-serif text-3xl font-semibold text-[#1F2421] sm:text-4xl">
          ¡Excelente participación!
        </h2>
        <p className="relative mx-auto mt-3 max-w-md text-base leading-7 text-[#525B56]">
          Tu resultado en <strong className="font-semibold text-[#1B365D]">{title}</strong> fue de{" "}
          <strong className="font-semibold text-[#1F2421]">
            {score} de {questions.length}
          </strong>{" "}
          aciertos ({ratio}%).
        </p>

        <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setPosition(0);
              setScore(0);
              setSelected(null);
            }}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] shadow-[0_10px_28px_-10px_rgba(74,107,93,0.45)] transition hover:bg-[#385448] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B5D]"
          >
            <RotateCcw className="size-4" aria-hidden />
            Volver a jugar
          </button>
          <Link
            href="/juegos"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#F2EFE9] px-6 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"
          >
            Ver más juegos
          </Link>
        </div>
      </section>
    );
  }

  const progress = Math.round(((position + (selected !== null ? 1 : 0)) / questions.length) * 100);

  return (
    <section className="rounded-3xl border border-[#1B365D]/12 bg-[#FAF8F5] p-6 shadow-[0_20px_50px_-15px_rgba(27,54,93,0.16)] sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 rounded-full bg-[#EEF3F0] px-3.5 py-1.5 text-xs font-semibold text-[#385448]">
          <Sparkles className="size-3.5 text-[#C88A36]" aria-hidden />
          {title} · Pregunta {position + 1} de {questions.length}
        </p>
        <span className="rounded-full border border-[#1B365D]/10 bg-[#F2EFE9] px-3.5 py-1.5 text-xs font-semibold text-[#1B365D]">
          Puntos: {score}
        </span>
      </div>

      <div aria-hidden className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#F2EFE9]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#4A6B5D] to-[#C88A36] transition-all duration-300"
          style={{ width: `${Math.max(8, progress)}%` }}
        />
      </div>

      <h2 className="mt-6 font-serif text-2xl leading-snug font-semibold text-[#1F2421] sm:text-3xl">
        {question.prompt}
      </h2>

      <div className="mt-6 grid gap-3">
        {question.options.map((option, index) => {
          const answered = selected !== null;
          const correct = answered && index === question.answerIndex;
          const wrong = answered && selected === index && !correct;

          return (
            <button
              key={`${question.id}-${index}`}
              type="button"
              onClick={() => {
                if (selected === null) {
                  setSelected(index);
                  if (index === question.answerIndex) setScore((value) => value + 1);
                }
              }}
              disabled={answered}
              className={`flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B5D] disabled:cursor-default sm:text-base ${
                correct
                  ? "border-[#4A6B5D] bg-[#EEF3F0] text-[#1F2421]"
                  : wrong
                    ? "border-[#C88A36] bg-[#C88A36]/12 text-[#1F2421]"
                    : "border-[#1B365D]/12 bg-[#FAF8F5] text-[#1F2421] hover:border-[#4A6B5D]/50 hover:bg-[#F2EFE9]"
              }`}
            >
              <span className="flex items-center gap-3">
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                    correct
                      ? "bg-[#4A6B5D] text-[#FAF8F5]"
                      : wrong
                        ? "bg-[#C88A36] text-[#FAF8F5]"
                        : "bg-[#F2EFE9] text-[#1B365D]"
                  }`}
                >
                  {optionLabels[index] ?? index + 1}
                </span>
                <span>{option}</span>
              </span>

              {correct && <CheckCircle2 className="size-5 shrink-0 text-[#4A6B5D]" aria-hidden />}
              {wrong && <XCircle className="size-5 shrink-0 text-[#B07628]" aria-hidden />}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="mt-6 space-y-4 rounded-2xl border border-[#1B365D]/10 bg-[#EEF3F0] p-5">
          <p role="status" className="text-sm leading-7 text-[#1F2421]">
            <strong className="font-semibold text-[#1B365D]">
              {selected === question.answerIndex ? "¡Correcto! " : "La respuesta correcta está marcada arriba. "}
            </strong>
            {question.explanation ? (
              <span className="text-[#525B56]">{question.explanation}</span>
            ) : (
              <span className="text-[#525B56]">Sigamos aprendiendo juntos de la Palabra.</span>
            )}
          </p>

          <button
            type="button"
            onClick={next}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#284875] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6B5D]"
          >
            {position + 1 === questions.length ? "Ver resultado" : "Siguiente pregunta"}
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      )}
    </section>
  );
}
