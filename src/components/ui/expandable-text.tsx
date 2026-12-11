"use client";
// Texto largo recortado a pocas líneas con botón «Leer más / Leer menos» (respeta saltos de línea).
// Sin dependencias externas. Usado por: ActivitiesArchive.tsx (descripción de cada actividad).

import { useId, useState } from "react";

const CLAMP = { 3: "line-clamp-3", 4: "line-clamp-4", 5: "line-clamp-5" } as const;

export function ExpandableText({ text, lines = 4, minLength = 220, className = "" }: {
  text: string;
  lines?: keyof typeof CLAMP;
  /** Por debajo de este largo se muestra completo, sin botón. */
  minLength?: number;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const long = text.length > minLength;
  return (
    <div className={className}>
      <p id={id} className={`whitespace-pre-line break-words ${long && !expanded ? CLAMP[lines] : ""}`}>{text}</p>
      {long && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-[#1B365D] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#C88A36]"
        >
          {expanded ? "Leer menos" : "Leer más"}
        </button>
      )}
    </div>
  );
}
