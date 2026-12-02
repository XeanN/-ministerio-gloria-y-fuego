"use client";
// Juego de trivia bíblica por niveles (Semilla, Discípulo, Sabiduría) con filtro temático.
// Consume: trivia-data.ts. Provee el componente interactivo para la página /juegos.

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  THEME_OPTIONS,
  TRIVIA_LEVELS,
  type TriviaTheme,
} from "./trivia-data";

export function BibleTriviaGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [selectedTheme, setSelectedTheme] = useState<TriviaTheme>("Todos los temas");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);

  const currentLevel = TRIVIA_LEVELS[levelIndex];
  const filteredQuestions = useMemo(() => {
    if (selectedTheme === "Todos los temas") return currentLevel.questions;
    return currentLevel.questions.filter((q) => q.theme === selectedTheme);
  }, [currentLevel, selectedTheme]);

  const isFinished = questionIndex >= filteredQuestions.length;
  const currentQuestion = filteredQuestions[questionIndex];

  function selectLevel(index: number) {
    setLevelIndex(index);
    setQuestionIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setStreak(0);
  }

  function selectTheme(theme: TriviaTheme) {
    setSelectedTheme(theme);
    setQuestionIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
  }

  function handleAnswer(optionIdx: number) {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.answerIndex) {
      setScore((v) => v + currentLevel.pointsPerQuestion);
      setCorrectCount((v) => v + 1);
      setStreak((v) => v + 1);
    } else {
      setStreak(0);
    }
  }

  function nextQuestion() {
    setSelectedOption(null);
    setQuestionIndex((v) => v + 1);
  }

  function resetLevel() {
    setQuestionIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setStreak(0);
  }

  const progress =
    filteredQuestions.length === 0
      ? 0
      : isFinished
        ? 100
        : Math.round(
            ((questionIndex + (selectedOption !== null ? 1 : 0)) / filteredQuestions.length) * 100,
          );

  return (
    <section
      id="trivia"
      aria-labelledby="trivia-titulo"
      className="overflow-hidden rounded-[2rem] border border-[#1B365D]/10 bg-[#FAF8F5] p-6 shadow-[0_20px_50px_-15px_rgba(27,54,93,0.16)] sm:p-10"
    >
      {/* Cabecera y marcador */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1B365D]/10 pb-6">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase">
            <BookOpen className="size-4 text-[#C88A36]" aria-hidden />
            Aprende jugando por niveles y temáticas
          </p>
          <h2 id="trivia-titulo" className="mt-1.5 font-serif text-3xl font-semibold text-[#1F2421]">
            Trivia Bíblica
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-2xl bg-[#F2EFE9] px-4 py-2">
            <Flame className="size-4 text-[#C88A36]" aria-hidden />
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[#525B56] uppercase">Racha</p>
              <p className="font-serif text-xl font-semibold text-[#1F2421]">{streak}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-[#4A6B5D] px-4 py-2 text-[#FAF8F5]">
            <Award className="size-4 text-[#C88A36]" aria-hidden />
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[#FAF8F5]/80 uppercase">Puntaje</p>
              <p className="font-serif text-xl font-semibold">{score}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Selector de niveles */}
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {TRIVIA_LEVELS.map((lvl, idx) => {
          const active = idx === levelIndex;
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => selectLevel(idx)}
              className={`min-h-24 cursor-pointer rounded-2xl border p-4 text-left transition ${
                active
                  ? "border-[#1B365D] bg-[#1B365D] text-[#FAF8F5] shadow-[0_10px_30px_-12px_rgba(27,54,93,0.45)]"
                  : "border-[#1B365D]/10 bg-[#F2EFE9] text-[#1F2421] hover:bg-[#EEF3F0]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif text-base font-semibold">{lvl.name}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    active ? "bg-[#C88A36] text-[#FAF8F5]" : "bg-[#FAF8F5] text-[#4A6B5D]"
                  }`}
                >
                  {lvl.badge}
                </span>
              </div>
              <p
                className={`mt-1.5 text-xs leading-5 ${active ? "text-[#FAF8F5]/80" : "text-[#525B56]"}`}
              >
                {lvl.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selector de temática */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-semibold tracking-wider text-[#525B56] uppercase">Tema:</span>
        {THEME_OPTIONS.map((theme) => {
          const active = selectedTheme === theme;
          return (
            <button
              key={theme}
              type="button"
              onClick={() => selectTheme(theme)}
              className={`min-h-10 cursor-pointer rounded-full px-4 text-xs font-semibold transition ${
                active
                  ? "bg-[#4A6B5D] text-[#FAF8F5]"
                  : "border border-[#1B365D]/12 bg-[#FAF8F5] text-[#525B56] hover:bg-[#EEF3F0] hover:text-[#1B365D]"
              }`}
            >
              {theme}
            </button>
          );
        })}
      </div>

      {/* Barra de progreso */}
      <div className="mt-6">
        <div className="flex items-center justify-between text-xs font-semibold text-[#525B56]">
          <span>
            {isFinished
              ? `${currentLevel.name} completado`
              : `Pregunta ${questionIndex + 1} de ${filteredQuestions.length} · +${currentLevel.pointsPerQuestion} pts`}
          </span>
          <span>{progress}%</span>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#F2EFE9]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#4A6B5D] to-[#C88A36] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Resultado o pregunta activa */}
      {isFinished ? (
        <div className="mt-8 rounded-3xl border border-[#4A6B5D]/20 bg-[#EEF3F0] p-8 text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#C88A36] shadow-sm">
            <Sparkles className="size-7" aria-hidden />
          </span>
          <h3 className="mt-4 font-serif text-3xl font-semibold text-[#1F2421]">
            ¡Completaste {currentLevel.name}!
          </h3>
          <p className="mt-2 text-base text-[#525B56]">
            Acertaste{" "}
            <strong className="font-semibold text-[#1F2421]">{correctCount}</strong> de{" "}
            {filteredQuestions.length} preguntas. Puntaje total acumulado:{" "}
            <strong className="font-semibold text-[#1B365D]">{score} pts</strong>.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetLevel}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#1B365D]/18 bg-[#FAF8F5] px-5 text-sm font-semibold text-[#1B365D] transition hover:bg-[#F2EFE9]"
            >
              <RotateCcw className="size-4" aria-hidden />
              Repetir nivel
            </button>
            {levelIndex < TRIVIA_LEVELS.length - 1 && (
              <button
                type="button"
                onClick={() => selectLevel(levelIndex + 1)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#C88A36] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#B07628]"
              >
                Ir a {TRIVIA_LEVELS[levelIndex + 1].name}
                <ArrowRight className="size-4" aria-hidden />
              </button>
            )}
          </div>
        </div>
      ) : (
        currentQuestion && (
          <div className="mt-8 space-y-6">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#EEF3F0] px-3 py-1 text-xs font-semibold text-[#385448]">
                {currentQuestion.theme}
              </span>
            </div>

            <h3 className="font-serif text-2xl leading-snug font-semibold text-[#1F2421] sm:text-[1.7rem]">
              {currentQuestion.prompt}
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              {currentQuestion.options.map((option, idx) => {
                const answered = selectedOption !== null;
                const isCorrectOption = idx === currentQuestion.answerIndex;
                const isChosenWrong =
                  answered && selectedOption === idx && !isCorrectOption;
                return (
                  <button
                    key={`${currentQuestion.id}-${idx}`}
                    type="button"
                    disabled={answered}
                    onClick={() => handleAnswer(idx)}
                    className={`flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 text-left text-sm font-semibold transition duration-200 ${
                      answered && isCorrectOption
                        ? "border-[#4A6B5D] bg-[#EEF3F0] text-[#1F2421] shadow-sm"
                        : isChosenWrong
                          ? "border-[#C88A36] bg-[#F2EFE9] text-[#1F2421]"
                          : "border-[#1B365D]/12 bg-[#FAF8F5] text-[#1F2421] hover:border-[#4A6B5D] hover:bg-[#EEF3F0]/60"
                    } disabled:cursor-default`}
                  >
                    <span>{option}</span>
                    {answered && isCorrectOption && (
                      <CheckCircle2 className="size-5 shrink-0 text-[#4A6B5D]" aria-hidden />
                    )}
                    {isChosenWrong && (
                      <XCircle className="size-5 shrink-0 text-[#C88A36]" aria-hidden />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div
                role="status"
                className="rounded-3xl border border-[#4A6B5D]/20 bg-gradient-to-br from-[#EEF3F0] to-[#F2EFE9] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#385448]">
                    <CheckCircle2 className="size-4 text-[#4A6B5D]" aria-hidden />
                    {selectedOption === currentQuestion.answerIndex
                      ? `¡Excelente! +${currentLevel.pointsPerQuestion} puntos`
                      : `La respuesta correcta es: ${currentQuestion.options[currentQuestion.answerIndex]}`}
                  </p>
                  <Link
                    href={`/biblia?ref=${encodeURIComponent(currentQuestion.verseRef)}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#1B365D] transition hover:bg-[#1B365D] hover:text-[#FAF8F5]"
                  >
                    <BookOpen className="size-3.5 text-[#C88A36]" aria-hidden />
                    {currentQuestion.verseRef} (RVR1960)
                  </Link>
                </div>

                <p className="mt-3 font-serif text-base leading-relaxed text-[#1F2421] italic">
                  {currentQuestion.verseText}
                </p>

                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
                  >
                    {questionIndex + 1 === filteredQuestions.length
                      ? "Ver resultado"
                      : "Siguiente pregunta"}
                    <ArrowRight className="size-4" aria-hidden />
                  </button>
                </div>
              </div>
            )}
          </div>
        )
      )}
    </section>
  );
}
