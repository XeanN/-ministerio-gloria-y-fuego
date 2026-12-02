"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Eye, Pause, Play, RotateCcw, Shuffle, Timer, Users } from "lucide-react";

type ChallengeAudience = "Todas" | "Niños y Familias" | "Jóvenes" | "Grupos de Casa";

type QuickChallenge = {
  id: string;
  audience: Exclude<ChallengeAudience, "Todas">;
  difficulty: "Fácil" | "Medio" | "Reto";
  category: string;
  prompt: string;
  answer: string;
  verseRef: string;
  verseQuote: string;
};

const challenges: readonly QuickChallenge[] = [
  {
    id: "q1",
    audience: "Niños y Familias",
    difficulty: "Fácil",
    category: "Personajes bíblicos",
    prompt: "Nombra al niño que escuchó la voz de Dios en el templo y respondió: «Habla, porque tu siervo oye».",
    answer: "Samuel, quien respondió guiado por el sacerdote Elí.",
    verseRef: "1 Samuel 3:10",
    verseQuote: "«Y vino Jehová y se paró, y llamó como las otras veces: ¡Samuel, Samuel! Entonces Samuel dijo: Habla, porque tu siervo oye.»",
  },
  {
    id: "q2",
    audience: "Niños y Familias",
    difficulty: "Fácil",
    category: "Milagros de Jesús",
    prompt: "¿Qué caminó Jesús por la noche sobre el mar de Galilea mientras sus discípulos estaban en la barca?",
    answer: "Caminó sobre el mar y animó a sus discípulos diciendo: «¡Tened ánimo; yo soy, no temáis!»",
    verseRef: "Mateo 14:25-27",
    verseQuote: "«Mas a la cuarta vigilia de la noche, Jesús vino a ellos andando sobre el mar.»",
  },
  {
    id: "q3",
    audience: "Jóvenes",
    difficulty: "Medio",
    category: "Propósito y fe",
    prompt: "¿Qué consejo escribió Pablo al joven Timoteo sobre no dejar que nadie tuviera en poco su juventud?",
    answer: "Ser ejemplo de los creyentes en palabra, conducta, amor, espíritu, fe y pureza.",
    verseRef: "1 Timoteo 4:12",
    verseQuote: "«Ninguno tenga en poco tu juventud, sino sé ejemplo de los creyentes en palabra, conducta, amor, espíritu, fe y pureza.»",
  },
  {
    id: "q4",
    audience: "Jóvenes",
    difficulty: "Medio",
    category: "Sabiduría diaria",
    prompt: "Según Proverbios 3:5, ¿qué debemos hacer en lugar de apoyarnos en nuestra propia prudencia?",
    answer: "Confiar en Jehová de todo corazón.",
    verseRef: "Proverbios 3:5-6",
    verseQuote: "«Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia.»",
  },
  {
    id: "q5",
    audience: "Grupos de Casa",
    difficulty: "Reto",
    category: "Armadura y oración",
    prompt: "En Efesios 6, además de tomar la armadura de Dios, ¿qué nos llama a hacer en todo tiempo en el Espíritu?",
    answer: "Orar en todo tiempo con toda oración y súplica, velando con toda perseverancia por todos los santos.",
    verseRef: "Efesios 6:18",
    verseQuote: "«orando en todo tiempo con toda oración y súplica en el Espíritu, y velando en ello con toda perseverancia...»",
  },
  {
    id: "q6",
    audience: "Grupos de Casa",
    difficulty: "Medio",
    category: "Comunidad y unidad",
    prompt: "¿Qué compara el Salmo 133 con el buen óleo sobre la cabeza y el rocío de Hermón?",
    answer: "Lo bueno y delicioso que es habitar los hermanos juntos en armonía.",
    verseRef: "Salmos 133:1",
    verseQuote: "«¡Mirad cuán bueno y cuán delicioso es habitar los hermanos juntos en armonía!»",
  },
  {
    id: "q7",
    audience: "Niños y Familias",
    difficulty: "Fácil",
    category: "Dinámica en casa",
    prompt: "Reto relámpago: Cada participante menciona un libro del Nuevo Testamento en menos de 20 segundos.",
    answer: "Pueden elegir cualquiera de los 27 libros: desde Mateo hasta Apocalipsis.",
    verseRef: "2 Timoteo 3:16",
    verseQuote: "«Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia.»",
  },
  {
    id: "q8",
    audience: "Jóvenes",
    difficulty: "Reto",
    category: "Promesas",
    prompt: "Completa la promesa de Isaías 40:31: «Pero los que esperan a Jehová tendrán nuevas ____; levantarán alas como las ____».",
    answer: "«...tendrán nuevas fuerzas; levantarán alas como las águilas; correrán, y no se cansarán; caminarán, y no se fatigarán.»",
    verseRef: "Isaías 40:31",
    verseQuote: "«pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas...»",
  },
];

const audienceFilters: readonly ChallengeAudience[] = [
  "Todas",
  "Niños y Familias",
  "Jóvenes",
  "Grupos de Casa",
];

const timerPresets = [0, 20, 45] as const;

export function QuickBibleChallenge() {
  const [audience, setAudience] = useState<ChallengeAudience>("Todas");
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState<0 | 20 | 45>(20);
  const [secondsLeft, setSecondsLeft] = useState<number>(20);
  const [timerRunning, setTimerRunning] = useState(false);
  const [teamAScore, setTeamAScore] = useState(0);
  const [teamBScore, setTeamBScore] = useState(0);

  const visibleChallenges = useMemo(() => {
    if (audience === "Todas") return challenges;
    return challenges.filter((c) => c.audience === audience);
  }, [audience]);

  const current = visibleChallenges[index % visibleChallenges.length] ?? challenges[0];

  useEffect(() => {
    if (!timerRunning || timerSeconds === 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timerSeconds]);

  function changeTimerPreset(preset: 0 | 20 | 45) {
    setTimerSeconds(preset);
    setSecondsLeft(preset);
    setTimerRunning(false);
  }

  function nextChallenge(random = false) {
    setRevealed(false);
    setTimerRunning(false);
    setSecondsLeft(timerSeconds);
    if (random && visibleChallenges.length > 1) {
      let next = Math.floor(Math.random() * visibleChallenges.length);
      if (next === index % visibleChallenges.length) {
        next = (next + 1) % visibleChallenges.length;
      }
      setIndex(next);
    } else {
      setIndex((prev) => (prev + 1) % visibleChallenges.length);
    }
  }

  function changeAudience(nextAudience: ChallengeAudience) {
    setAudience(nextAudience);
    setIndex(0);
    setRevealed(false);
    setTimerRunning(false);
    setSecondsLeft(timerSeconds);
  }

  const timerPct = timerSeconds > 0 ? Math.round((secondsLeft / timerSeconds) * 100) : 0;

  return (
    <section
      id="desafio-rapido"
      aria-labelledby="desafio-rapido-titulo"
      className="relative overflow-hidden rounded-[2rem] border border-[#1B365D]/10 bg-[#FAF8F5] p-6 shadow-[0_20px_50px_-15px_rgba(27,54,93,0.16)] sm:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1B365D]/10 pb-6">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#C88A36] uppercase">
            <Timer className="size-4" aria-hidden />
            Modo rápido · Dinámicas y retos con reloj
          </p>
          <h2 id="desafio-rapido-titulo" className="mt-1.5 font-serif text-3xl font-semibold text-[#1F2421]">
            Desafío Rápido en Familia o Grupo
          </h2>
        </div>

        {/* Marcador opcional por equipos */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setTeamAScore((v) => v + 1)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border border-[#1B365D]/12 bg-[#EEF3F0] px-4 text-xs font-semibold text-[#1B365D] transition hover:bg-[#4A6B5D] hover:text-[#FAF8F5]"
          >
            <Users className="size-3.5 text-[#4A6B5D]" aria-hidden />
            Equipo A: <strong>{teamAScore}</strong> (+1)
          </button>
          <button
            type="button"
            onClick={() => setTeamBScore((v) => v + 1)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border border-[#1B365D]/12 bg-[#F2EFE9] px-4 text-xs font-semibold text-[#1B365D] transition hover:bg-[#C88A36] hover:text-[#FAF8F5]"
          >
            <Users className="size-3.5 text-[#C88A36]" aria-hidden />
            Equipo B: <strong>{teamBScore}</strong> (+1)
          </button>
          {(teamAScore > 0 || teamBScore > 0) && (
            <button
              type="button"
              onClick={() => {
                setTeamAScore(0);
                setTeamBScore(0);
              }}
              aria-label="Reiniciar marcador de equipos"
              className="flex size-11 cursor-pointer items-center justify-center rounded-2xl border border-[#1B365D]/10 text-[#525B56] hover:bg-[#F2EFE9]"
            >
              <RotateCcw className="size-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filtros de audiencia y control de temporizador */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Filtrar retos por grupo" className="flex flex-wrap gap-2">
          {audienceFilters.map((item) => {
            const active = audience === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => changeAudience(item)}
                className={`min-h-11 cursor-pointer rounded-full px-4 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-[#1B365D] text-[#FAF8F5]"
                    : "border border-[#1B365D]/12 bg-[#F2EFE9] text-[#525B56] hover:bg-[#EEF3F0] hover:text-[#1B365D]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#525B56]">Temporizador:</span>
          {timerPresets.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => changeTimerPreset(preset)}
              className={`min-h-10 cursor-pointer rounded-full px-3.5 text-xs font-semibold transition ${
                timerSeconds === preset
                  ? "bg-[#C88A36] text-[#FAF8F5]"
                  : "border border-[#1B365D]/12 bg-[#FAF8F5] text-[#525B56] hover:bg-[#F2EFE9]"
              }`}
            >
              {preset === 0 ? "Sin reloj" : `${preset} seg`}
            </button>
          ))}
        </div>
      </div>

      {/* Tarjeta principal del reto */}
      <div className="mt-6 rounded-3xl border border-[#1B365D]/10 bg-[#F2EFE9] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#1B365D] px-3.5 py-1 text-xs font-semibold text-[#FAF8F5]">
              {current.audience}
            </span>
            <span className="rounded-full bg-[#FAF8F5] px-3.5 py-1 text-xs font-semibold text-[#4A6B5D]">
              {current.category} · {current.difficulty}
            </span>
          </div>

          {timerSeconds > 0 && (
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-3.5 py-1 font-mono text-sm font-bold ${
                  secondsLeft === 0
                    ? "bg-[#C88A36] text-[#FAF8F5]"
                    : "bg-[#FAF8F5] text-[#1B365D]"
                }`}
              >
                {secondsLeft === 0 ? "¡Tiempo!" : `${secondsLeft}s`}
              </span>
              <button
                type="button"
                onClick={() => {
                  if (secondsLeft === 0) setSecondsLeft(timerSeconds);
                  setTimerRunning((prev) => !prev);
                }}
                className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#4A6B5D] px-4 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
              >
                {timerRunning ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
                {timerRunning ? "Pausar" : secondsLeft === 0 ? "Reiniciar reloj" : "Iniciar reloj"}
              </button>
            </div>
          )}
        </div>

        {timerSeconds > 0 && (
          <div aria-hidden className="mt-4 h-2 overflow-hidden rounded-full bg-[#FAF8F5]">
            <div
              className="h-full rounded-full bg-[#C88A36] transition-all duration-500"
              style={{ width: `${timerPct}%` }}
            />
          </div>
        )}

        <h3 className="mt-5 font-serif text-2xl leading-snug font-semibold text-[#1F2421] sm:text-3xl">
          {current.prompt}
        </h3>

        {revealed ? (
          <div className="mt-6 rounded-2xl border border-[#4A6B5D]/20 bg-[#EEF3F0] p-5">
            <p className="text-xs font-semibold tracking-wider text-[#4A6B5D] uppercase">
              Respuesta y cita RVR1960
            </p>
            <p className="mt-2 text-base font-medium leading-7 text-[#1F2421]">{current.answer}</p>
            <blockquote className="mt-3 rounded-xl bg-[#FAF8F5] p-4 font-serif text-sm leading-6 text-[#1B365D] italic">
              {current.verseQuote}
            </blockquote>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#4A6B5D]">{current.verseRef} (RVR1960)</span>
              <Link
                href={`/biblia?ref=${encodeURIComponent(current.verseRef)}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B365D] hover:underline"
              >
                <BookOpen className="size-3.5 text-[#C88A36]" aria-hidden />
                Abrir pasaje en /biblia
              </Link>
            </div>
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          {!revealed ? (
            <button
              type="button"
              onClick={() => {
                setRevealed(true);
                setTimerRunning(false);
              }}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
            >
              <Eye className="size-4" aria-hidden />
              Revelar respuesta + cita RVR1960
            </button>
          ) : (
            <span className="text-xs font-semibold text-[#4A6B5D]">
              ¿Acertaron? Suma +1 al equipo arriba y pasa al siguiente reto.
            </span>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => nextChallenge(true)}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#FAF8F5] px-5 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"
            >
              <Shuffle className="size-4 text-[#C88A36]" aria-hidden />
              Reto aleatorio
            </button>
            <button
              type="button"
              onClick={() => nextChallenge(false)}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
            >
              Siguiente reto
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
