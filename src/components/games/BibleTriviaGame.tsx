"use client";

import { useState } from "react";
import { ArrowRight, Award, BookOpen, CheckCircle2, Flame, RotateCcw, Sparkles, XCircle } from "lucide-react";

type TriviaQuestion = {
  id: string;
  prompt: string;
  options: readonly string[];
  answerIndex: number;
  verseRef: string;
  verseText: string;
};

type TriviaLevel = {
  id: "semilla" | "discipulo" | "sabiduria";
  name: string;
  badge: string;
  description: string;
  pointsPerQuestion: number;
  questions: readonly TriviaQuestion[];
};

const levels: readonly TriviaLevel[] = [
  {
    id: "semilla",
    name: "Nivel 1 · Semilla",
    badge: "Básico",
    description: "Historias fundamentales de la Biblia ideales para niños y primeros pasos.",
    pointsPerQuestion: 10,
    questions: [
      {
        id: "s1",
        prompt: "¿Quién construyó el arca por instrucción de Dios?",
        options: ["Moisés", "Noé", "Abraham", "José"],
        answerIndex: 1,
        verseRef: "Génesis 6:13-14",
        verseText: "«Hazte un arca de madera de gofer; harás aposentos en el arca, y la calafatearás con brea por dentro y por fuera.»",
      },
      {
        id: "s2",
        prompt: "¿En qué ciudad nació Jesús?",
        options: ["Nazaret", "Jerusalén", "Belén", "Jericó"],
        answerIndex: 2,
        verseRef: "Mateo 2:1",
        verseText: "«Cuando Jesús nació en Belén de Judea en días del rey Herodes...»",
      },
      {
        id: "s3",
        prompt: "¿Con qué alimento multiplicado dio de comer Jesús a una gran multitud?",
        options: ["Trigo y uvas", "Cinco panes y dos peces", "Miel y leche", "Higos y aceitunas"],
        answerIndex: 1,
        verseRef: "Juan 6:9-11",
        verseText: "«Aquí está un muchacho, que tiene cinco panes de cebada y dos pececillos...»",
      },
      {
        id: "s4",
        prompt: "¿Cuál es el primer libro de toda la Biblia?",
        options: ["Éxodo", "Salmos", "Génesis", "Mateo"],
        answerIndex: 2,
        verseRef: "Génesis 1:1",
        verseText: "«En el principio creó Dios los cielos y la tierra.»",
      },
      {
        id: "s5",
        prompt: "¿A quién llamó Jesús diciendo «Venid en pos de mí, y os haré pescadores de hombres»?",
        options: ["Simón Pedro y Andrés", "Zaqueo y Nicodemo", "Lázaro y Esteban", "Pablo y Bernabé"],
        answerIndex: 0,
        verseRef: "Mateo 4:18-19",
        verseText: "«Y les dijo: Venid en pos de mí, y os haré pescadores de hombres.»",
      },
    ],
  },
  {
    id: "discipulo",
    name: "Nivel 2 · Discípulo",
    badge: "Intermedio",
    description: "Enseñanzas de Jesús, salmos y hechos clave de la iglesia primitiva.",
    pointsPerQuestion: 15,
    questions: [
      {
        id: "d1",
        prompt: "¿Cuál es la primera bienaventuranza que pronunció Jesús en el Sermón del Monte?",
        options: [
          "Bienaventurados los mansos",
          "Bienaventurados los pobres en espíritu",
          "Bienaventurados los pacificadores",
          "Bienaventurados los de limpio corazón",
        ],
        answerIndex: 1,
        verseRef: "Mateo 5:3",
        verseText: "«Bienaventurados los pobres en espíritu, porque de ellos es el reino de los cielos.»",
      },
      {
        id: "d2",
        prompt: "¿Cuántos días estuvo Lázaro en el sepulcro antes de que Jesús lo resucitara?",
        options: ["Dos días", "Tres días", "Cuatro días", "Siete días"],
        answerIndex: 2,
        verseRef: "Juan 11:17",
        verseText: "«Vino, pues, Jesús, y halló que hacía ya cuatro días que Lázaro estaba en el sepulcro.»",
      },
      {
        id: "d3",
        prompt: "¿Qué fruto del Espíritu menciona primero el apóstol Pablo en Gálatas 5:22?",
        options: ["Paz", "Gozo", "Paciencia", "Amor"],
        answerIndex: 3,
        verseRef: "Gálatas 5:22",
        verseText: "«Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe...»",
      },
      {
        id: "d4",
        prompt: "¿En qué fiesta descendió el Espíritu Santo sobre los discípulos en Jerusalén?",
        options: ["Pascua", "Pentecostés", "Tabernáculos", "Purim"],
        answerIndex: 1,
        verseRef: "Hechos 2:1-4",
        verseText: "«Cuando llegó el día de Pentecostés, estaban todos unánimes juntos.»",
      },
      {
        id: "d5",
        prompt: "¿Qué libro de la Biblia contiene el verso «Lámpara es a mis pies tu palabra, y lumbrera a mi camino»?",
        options: ["Proverbios", "Eclesiastés", "Salmos", "Isaías"],
        answerIndex: 2,
        verseRef: "Salmos 119:105",
        verseText: "«Lámpara es a mis pies tu palabra, y lumbrera a mi camino.»",
      },
    ],
  },
  {
    id: "sabiduria",
    name: "Nivel 3 · Sabiduría",
    badge: "Desafío",
    description: "Detalles proféticos, cartas apostólicas y personajes del Antiguo y Nuevo Testamento.",
    pointsPerQuestion: 20,
    questions: [
      {
        id: "w1",
        prompt: "¿Qué profeta vio un valle de huesos secos que cobraron vida por el Espíritu de Dios?",
        options: ["Jeremías", "Ezequiel", "Isaías", "Oseas"],
        answerIndex: 1,
        verseRef: "Ezequiel 37:1-5",
        verseText: "«La mano de Jehová vino sobre mí, y me llevó en el Espíritu de Jehová, y me puso en medio de un valle que estaba lleno de huesos.»",
      },
      {
        id: "w2",
        prompt: "¿A qué iglesia escribió Pablo que mantuvieran la paz que sobrepasa todo entendimiento?",
        options: ["Éfeso", "Corinto", "Filipos", "Colosas"],
        answerIndex: 2,
        verseRef: "Filipenses 4:7",
        verseText: "«Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús.»",
      },
      {
        id: "w3",
        prompt: "¿Quién dijo «Yo y mi casa serviremos a Jehová»?",
        options: ["Caleb", "Josué", "Gedeón", "Samuel"],
        answerIndex: 1,
        verseRef: "Josué 24:15",
        verseText: "«...pero yo y mi casa serviremos a Jehová.»",
      },
      {
        id: "w4",
        prompt: "¿Qué mujer fue jueza y profetisa en Israel, recordada junto a Barac en un cántico de victoria?",
        options: ["Rut", "Débora", "Ester", "Ana"],
        answerIndex: 1,
        verseRef: "Jueces 4:4",
        verseText: "«Gobernaba en aquel tiempo a Israel una mujer, Débora, profetisa, mujer de Lapidot.»",
      },
      {
        id: "w5",
        prompt: "Según Hebreos 11:1, ¿qué es la fe?",
        options: [
          "La certeza de lo que se espera, la convicción de lo que no se ve",
          "El cumplimiento estricto de los sacrificios",
          "La sabiduría acumulada de los antiguos",
          "El silencio frente a las pruebas",
        ],
        answerIndex: 0,
        verseRef: "Hebreos 11:1",
        verseText: "«Es, pues, la fe la certeza de lo que se espera, la convicción de lo que no se ve.»",
      },
    ],
  },
];

export function BibleTriviaGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);

  const currentLevel = levels[levelIndex];
  const isFinished = questionIndex >= currentLevel.questions.length;
  const currentQuestion = currentLevel.questions[questionIndex];

  function selectLevel(index: number) {
    setLevelIndex(index);
    setQuestionIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setStreak(0);
  }

  function handleAnswer(optionIdx: number) {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.answerIndex) {
      setScore((value) => value + currentLevel.pointsPerQuestion);
      setCorrectCount((value) => value + 1);
      setStreak((value) => value + 1);
    } else {
      setStreak(0);
    }
  }

  function nextQuestion() {
    setSelectedOption(null);
    setQuestionIndex((value) => value + 1);
  }

  function resetLevel() {
    setQuestionIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setStreak(0);
  }

  const progress = isFinished
    ? 100
    : Math.round(((questionIndex + (selectedOption !== null ? 1 : 0)) / currentLevel.questions.length) * 100);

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
            Aprende jugando por niveles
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
        {levels.map((lvl, idx) => {
          const active = idx === levelIndex;
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => selectLevel(idx)}
              className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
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
              <p className={`mt-1.5 text-xs leading-5 ${active ? "text-[#FAF8F5]/80" : "text-[#525B56]"}`}>
                {lvl.description}
              </p>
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
              : `Pregunta ${questionIndex + 1} de ${currentLevel.questions.length} · +${currentLevel.pointsPerQuestion} pts`}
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

      {/* Cuerpo del juego */}
      {isFinished ? (
        <div className="mt-8 rounded-3xl border border-[#4A6B5D]/20 bg-[#EEF3F0] p-8 text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#C88A36] shadow-sm">
            <Sparkles className="size-7" aria-hidden />
          </span>
          <h3 className="mt-4 font-serif text-3xl font-semibold text-[#1F2421]">
            ¡Completaste el {currentLevel.name}!
          </h3>
          <p className="mt-2 text-base text-[#525B56]">
            Acertaste <strong className="font-semibold text-[#1F2421]">{correctCount}</strong> de{" "}
            {currentLevel.questions.length} preguntas. Puntaje total acumulado:{" "}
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
            {levelIndex < levels.length - 1 && (
              <button
                type="button"
                onClick={() => selectLevel(levelIndex + 1)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#C88A36] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#B07628]"
              >
                Ir a {levels[levelIndex + 1].name}
                <ArrowRight className="size-4" aria-hidden />
              </button>
            )}
          </div>
        </div>
      ) : (
        currentQuestion && (
          <div className="mt-8 space-y-6">
            <h3 className="font-serif text-2xl leading-snug font-semibold text-[#1F2421] sm:text-[1.7rem]">
              {currentQuestion.prompt}
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              {currentQuestion.options.map((option, idx) => {
                const answered = selectedOption !== null;
                const isCorrectOption = idx === currentQuestion.answerIndex;
                const isChosenWrong = answered && selectedOption === idx && !isCorrectOption;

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
                    {isChosenWrong && <XCircle className="size-5 shrink-0 text-[#C88A36]" aria-hidden />}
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
                  <span className="rounded-full bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#1B365D]">
                    {currentQuestion.verseRef}
                  </span>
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
                    {questionIndex + 1 === currentLevel.questions.length ? "Ver resultado" : "Siguiente pregunta"}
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
