"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, Eye, RotateCcw, RotateCw, Sparkles, Trophy } from "lucide-react";

type WheelSegment = {
  id: string;
  label: string;
  shortLabel: string;
  audience: "Niños y Familias" | "Toda la familia";
  kind: "Pregunta bíblica" | "Reto en familia";
  color: string;
  textColor: string;
  prompt: string;
  answerOrTip: string;
  reference: string;
};

const segments: readonly WheelSegment[] = [
  {
    id: "arca",
    label: "El Arca de Noé",
    shortLabel: "Arca",
    audience: "Niños y Familias",
    kind: "Pregunta bíblica",
    color: "#1B365D",
    textColor: "#FAF8F5",
    prompt: "¿Qué señal puso Dios en el cielo como promesa a Noé después del diluvio?",
    answerOrTip: "Un arco iris en las nubes, recordando Su pacto de fidelidad con la tierra.",
    reference: "Génesis 9:13",
  },
  {
    id: "reto-abrazo",
    label: "Reto de Gratitud",
    shortLabel: "Gratitud",
    audience: "Toda la familia",
    kind: "Reto en familia",
    color: "#C88A36",
    textColor: "#FAF8F5",
    prompt: "Cada integrante en la mesa dice en voz alta una cosa por la que agradece a Dios hoy.",
    answerOrTip: "Cierren juntos diciendo: «Dad gracias en todo» (1 Tesalonicenses 5:18).",
    reference: "1 Tesalonicenses 5:18",
  },
  {
    id: "david",
    label: "David y Goliat",
    shortLabel: "David",
    audience: "Niños y Familias",
    kind: "Pregunta bíblica",
    color: "#4A6B5D",
    textColor: "#FAF8F5",
    prompt: "¿Cuántas piedras lisas recogió David del arroyo antes de enfrentar a Goliat?",
    answerOrTip: "Cinco piedras lisas, aunque solo usó una confiando en el nombre de Jehová.",
    reference: "1 Samuel 17:40",
  },
  {
    id: "reto-oracion",
    label: "Reto de Oración",
    shortLabel: "Oración",
    audience: "Toda la familia",
    kind: "Reto en familia",
    color: "#284875",
    textColor: "#FAF8F5",
    prompt: "Tomen 30 segundos para orar por la persona que está sentada a su derecha (o por un amigo).",
    answerOrTip: "Oren pidiendo paz, salud y alegría en su semana.",
    reference: "Santiago 5:16",
  },
  {
    id: "buen-pastor",
    label: "El Buen Pastor",
    shortLabel: "Pastor",
    audience: "Niños y Familias",
    kind: "Pregunta bíblica",
    color: "#B07628",
    textColor: "#FAF8F5",
    prompt: "Completa el verso: «Jehová es mi pastor; nada me ____».",
    answerOrTip: "«...nada me faltará. En lugares de delicados pastos me hará descansar.»",
    reference: "Salmos 23:1-2",
  },
  {
    id: "reto-verso",
    label: "Reto de Memoria",
    shortLabel: "Memoria",
    audience: "Niños y Familias",
    kind: "Reto en familia",
    color: "#385448",
    textColor: "#FAF8F5",
    prompt: "Repitan juntos en voz alta Juan 3:16 o nombren los 4 Evangelios del Nuevo Testamento.",
    answerOrTip: "Los 4 Evangelios son: Mateo, Marcos, Lucas y Juan.",
    reference: "Mateo · Marcos · Lucas · Juan",
  },
  {
    id: "daniel",
    label: "Daniel y los Leones",
    shortLabel: "Daniel",
    audience: "Niños y Familias",
    kind: "Pregunta bíblica",
    color: "#31537A",
    textColor: "#FAF8F5",
    prompt: "¿Cuántas veces al día abría Daniel su ventana hacia Jerusalén para orar a Dios?",
    answerOrTip: "Tres veces al día se arrodillaba, oraba y daba gracias delante de su Dios.",
    reference: "Daniel 6:10",
  },
  {
    id: "reto-servicio",
    label: "Reto de Bondad",
    shortLabel: "Bondad",
    audience: "Toda la familia",
    kind: "Reto en familia",
    color: "#5C7D6E",
    textColor: "#FAF8F5",
    prompt: "Elige una acción concreta de ayuda que harás esta semana por alguien de tu casa o iglesia.",
    answerOrTip: "«Sobrellevad los unos las cargas de los otros, y cumplid así la ley de Cristo.»",
    reference: "Gálatas 6:2",
  },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeSlice(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return ["M", cx, cy, "L", start.x, start.y, "A", r, r, 0, largeArcFlag, 0, end.x, end.y, "Z"].join(" ");
}

export function FaithWheelGame() {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [completedRound, setCompletedRound] = useState(false);
  const [points, setPoints] = useState(0);
  const [spinsCount, setSpinsCount] = useState(0);

  const sliceAngle = 360 / segments.length;

  function spinWheel() {
    if (spinning) return;
    const targetIndex = Math.floor(Math.random() * segments.length);
    const segmentCenter = targetIndex * sliceAngle + sliceAngle / 2;
    const desiredMod = (360 - segmentCenter) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const deltaToTarget = (desiredMod - currentMod + 360) % 360;
    const extraTurns = 5 * 360;
    const nextRotation = rotation + extraTurns + deltaToTarget;

    setSpinning(true);
    setShowAnswer(false);
    setCompletedRound(false);
    setRotation(nextRotation);

    window.setTimeout(() => {
      setSpinning(false);
      setSelectedIndex(targetIndex);
      setSpinsCount((value) => value + 1);
    }, 4100);
  }

  function claimPoints() {
    if (completedRound) return;
    setCompletedRound(true);
    setPoints((value) => value + 10);
  }

  const activeSegment = selectedIndex !== null ? segments[selectedIndex] : null;

  return (
    <section
      id="ruleta"
      aria-labelledby="ruleta-titulo"
      className="relative overflow-hidden rounded-[2rem] border border-[#1B365D]/10 bg-[#FAF8F5] p-6 shadow-[0_20px_50px_-15px_rgba(27,54,93,0.16)] sm:p-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#C88A36]/12 blur-2xl"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-[#1B365D]/10 pb-6">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#C88A36] uppercase">
            <Sparkles className="size-4" aria-hidden />
            Para familias y clases de niños
          </p>
          <h2 id="ruleta-titulo" className="mt-1.5 font-serif text-3xl font-semibold text-[#1F2421]">
            Ruleta de la Fe
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-2xl bg-[#EEF3F0] px-4 py-2 text-center">
            <p className="text-[11px] font-semibold tracking-wider text-[#4A6B5D] uppercase">Giros</p>
            <p className="font-serif text-xl font-semibold text-[#1F2421]">{spinsCount}</p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-[#1B365D] px-4 py-2 text-[#FAF8F5]">
            <Trophy className="size-4 text-[#C88A36]" aria-hidden />
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[#FAF8F5]/75 uppercase">Puntos</p>
              <p className="font-serif text-xl font-semibold">{points}</p>
            </div>
          </div>
          {(points > 0 || spinsCount > 0) && (
            <button
              type="button"
              onClick={() => {
                setPoints(0);
                setSpinsCount(0);
                setCompletedRound(false);
              }}
              aria-label="Reiniciar marcador de la ruleta"
              className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-2xl border border-[#1B365D]/12 bg-[#F2EFE9] px-3.5 text-xs font-semibold text-[#525B56] transition hover:text-[#1B365D]"
            >
              <RotateCcw className="size-3.5" aria-hidden />
              Reiniciar
            </button>
          )}
        </div>
      </div>

      <div className="relative mt-8 grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Ruleta SVG giratoria */}
        <div className="flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            {/* Puntero superior */}
            <div
              aria-hidden
              className="absolute -top-3 z-20 flex flex-col items-center drop-shadow-md"
            >
              <div className="h-0 w-0 border-x-[13px] border-t-[24px] border-x-transparent border-t-[#C88A36]" />
            </div>

            <div className="relative size-[300px] rounded-full border-8 border-[#F2EFE9] bg-[#F2EFE9] p-1.5 shadow-[0_20px_50px_-15px_rgba(27,54,93,0.25)] sm:size-[360px]">
              <svg
                viewBox="0 0 320 320"
                className="size-full rounded-full"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: "transform 4.1s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                role="img"
                aria-label="Ruleta de la Fe con 8 desafíos y preguntas bíblicas"
              >
                {segments.map((seg, index) => {
                  const startAngle = index * sliceAngle;
                  const endAngle = startAngle + sliceAngle;
                  const midAngle = startAngle + sliceAngle / 2;
                  const textPos = polarToCartesian(160, 160, 106, midAngle);

                  return (
                    <g key={seg.id}>
                      <path
                        d={describeSlice(160, 160, 158, startAngle, endAngle)}
                        fill={seg.color}
                        stroke="#FAF8F5"
                        strokeWidth="2"
                      />
                      <text
                        x={textPos.x}
                        y={textPos.y}
                        fill={seg.textColor}
                        fontSize="11.5"
                        fontWeight="700"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${midAngle - 90}, ${textPos.x}, ${textPos.y})`}
                      >
                        {seg.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Botón central */}
              <button
                type="button"
                onClick={spinWheel}
                disabled={spinning}
                aria-label="Girar la Ruleta de la Fe"
                className="absolute top-1/2 left-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-full border-4 border-[#FAF8F5] bg-[#C88A36] text-[#FAF8F5] shadow-lg transition hover:scale-105 hover:bg-[#B07628] disabled:cursor-wait disabled:opacity-90"
              >
                <RotateCw className={`size-5 ${spinning ? "animate-spin" : ""}`} aria-hidden />
                <span className="mt-0.5 text-[10px] font-bold tracking-wider uppercase">
                  {spinning ? "Gira" : "Girar"}
                </span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={spinWheel}
            disabled={spinning}
            className="mt-6 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-[#1B365D] px-8 text-sm font-semibold text-[#FAF8F5] shadow-[0_12px_30px_-12px_rgba(27,54,93,0.45)] transition hover:-translate-y-0.5 hover:bg-[#284875] disabled:cursor-wait disabled:opacity-70"
          >
            <RotateCw className={`size-4 ${spinning ? "animate-spin" : ""}`} aria-hidden />
            {spinning ? "Girando la ruleta..." : activeSegment ? "Girar otra vez" : "Girar la ruleta"}
          </button>
        </div>

        {/* Tarjeta de resultado */}
        <div className="rounded-3xl border border-[#1B365D]/10 bg-[#F2EFE9] p-6 sm:p-8" aria-live="polite">
          {spinning ? (
            <div className="flex min-h-72 flex-col items-center justify-center text-center">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#C88A36] shadow-sm">
                <RotateCw className="size-7 animate-spin" aria-hidden />
              </div>
              <p className="mt-4 font-serif text-2xl font-medium text-[#1F2421]">Preparando tu desafío...</p>
              <p className="mt-2 text-sm text-[#525B56]">¡Reúne a la familia alrededor de la pantalla!</p>
            </div>
          ) : activeSegment ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#1B365D] px-3.5 py-1 text-xs font-semibold text-[#FAF8F5]">
                  {activeSegment.kind}
                </span>
                <span className="rounded-full bg-[#EEF3F0] px-3.5 py-1 text-xs font-semibold text-[#385448]">
                  {activeSegment.audience}
                </span>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">{activeSegment.label}</p>
                <h3 className="mt-2 font-serif text-2xl leading-snug font-semibold text-[#1F2421]">
                  {activeSegment.prompt}
                </h3>
              </div>

              {showAnswer ? (
                <div className="rounded-2xl border border-[#4A6B5D]/20 bg-[#EEF3F0] p-4">
                  <p className="text-sm leading-6 font-medium text-[#1F2421]">{activeSegment.answerOrTip}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#4A6B5D]">Cita: {activeSegment.reference}</p>
                    <Link
                      href={
                        /\d/.test(activeSegment.reference)
                          ? `/biblia?ref=${encodeURIComponent(activeSegment.reference)}`
                          : "/biblia"
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B365D] hover:underline"
                    >
                      <BookOpen className="size-3.5 text-[#C88A36]" aria-hidden />
                      Leer en Biblia RVR1960
                    </Link>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowAnswer(true)}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#1B365D]/18 bg-[#FAF8F5] px-5 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"
                >
                  <Eye className="size-4 text-[#C88A36]" aria-hidden />
                  Ver respuesta o versículo guía
                </button>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1B365D]/10 pt-4">
                <button
                  type="button"
                  onClick={claimPoints}
                  disabled={completedRound}
                  className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-semibold transition ${
                    completedRound
                      ? "bg-[#4A6B5D]/15 text-[#385448]"
                      : "bg-[#4A6B5D] text-[#FAF8F5] hover:bg-[#385448]"
                  }`}
                >
                  <CheckCircle2 className="size-4" aria-hidden />
                  {completedRound ? "¡+10 puntos sumados!" : "¡Desafío cumplido! (+10 pts)"}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex min-h-72 flex-col items-start justify-center space-y-4">
              <span className="rounded-full bg-[#EEF3F0] px-3.5 py-1 text-xs font-semibold text-[#385448]">
                ¿Cómo jugar?
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#1F2421]">
                Gira la ruleta y comparte en familia
              </h3>
              <p className="text-sm leading-7 text-[#525B56]">
                Ideal para clases de niños, noches en familia o reuniones de jóvenes. Presiona <strong>«Girar la ruleta»</strong> para obtener una pregunta bíblica o un reto práctico de fe, oración y gratitud.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
