"use client";
// Reproductor de /en-vivo: portada con «Cargar reproductor aquí» + botones externos; al cargar, YouTube Live tiene prioridad
// (embed permanente del canal, 16:9) y Facebook queda como respaldo con un selector discreto si ambos están configurados.
// Facebook se muestra en un marco vertical (9:16, centrado) para no recortar las transmisiones hechas desde el celular.
// El video solo se carga tras el clic del visitante (sin reproducción automática al entrar).
// Consume: live-sources.ts, LiveExternalButtons, LiveEmptyState, next/image. Usado por: app/(public)/en-vivo/page.tsx.

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Radio } from "lucide-react";
import { isRemoteImage } from "@/lib/media/r2-public-url";
import { playerFrame, type LiveSource } from "@/lib/media/live-sources";
import { LiveEmptyState } from "./LiveEmptyState";
import { LiveExternalButtons } from "./LiveExternalButtons";

type Props = {
  /** Fuentes ordenadas por prioridad (YouTube primero). */
  sources: LiveSource[];
  title: string;
  scheduleLabel: string;
  posterSrc: string;
};

export function LiveStreamPlayer({ sources, title, scheduleLabel, posterSrc }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState(0);
  if (sources.length === 0) return <LiveEmptyState />;
  const current = sources[Math.min(active, sources.length - 1)];

  if (!loaded) {
    return (
      <div className="relative flex min-h-[420px] w-full flex-col justify-between gap-8 md:aspect-video overflow-hidden rounded-3xl bg-[#1B365D] p-6 text-[#FAF8F5] sm:p-10">
        <Image src={posterSrc} unoptimized={isRemoteImage(posterSrc)} alt="Transmisión dominical del Ministerio Gloria y Fuego" fill priority sizes="(max-width: 1024px) 100vw, 70vw" className="object-cover opacity-45" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#1B365D] via-[#1B365D]/65 to-[#1B365D]/35" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F5]/20 bg-[#FAF8F5]/12 px-4 py-1.5 text-xs font-semibold tracking-wider backdrop-blur-md">
            <span className="size-2 rounded-full bg-[#C88A36]" aria-hidden />
            {sources.map((s) => s.label).join(" · ")} Live oficial
          </span>
          <span className="rounded-full bg-[#1B365D]/70 px-3.5 py-1 text-xs font-medium text-[#FAF8F5]/85 backdrop-blur-md">{scheduleLabel}</span>
        </div>
        <div className="relative z-10 max-w-2xl space-y-4">
          <h2 className="font-serif text-3xl leading-snug font-medium sm:text-4xl">{title}</h2>
          <p className="text-sm leading-7 text-[#FAF8F5]/85 sm:text-base">
            Conéctate con nuestra transmisión dominical en vivo desde aquí o directamente en la plataforma que prefieras.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-[#C88A36] px-6 text-sm font-semibold text-[#FAF8F5] shadow-[0_12px_30px_-10px_rgba(200,138,54,0.65)] transition hover:bg-[#B07628]"
            >
              <Radio className="size-4" aria-hidden />
              Cargar reproductor aquí
            </button>
            <LiveExternalButtons sources={sources} />
          </div>
        </div>
      </div>
    );
  }

  const frame = playerFrame(current);
  return (
    <div className="space-y-4">
      {sources.length > 1 && (
        <div role="tablist" aria-label="Plataforma del reproductor" className="mx-auto flex w-fit gap-1 rounded-full bg-[#FAF8F5]/10 p-1">
          {sources.map((source, index) => (
            <button
              key={source.platform}
              type="button"
              role="tab"
              aria-selected={index === active}
              onClick={() => setActive(index)}
              className={`min-h-11 rounded-full px-5 text-sm font-semibold transition ${index === active ? "bg-[#FAF8F5] text-[#1B365D]" : "text-[#FAF8F5]/80 hover:text-[#FAF8F5]"}`}
            >
              {source.label}
            </button>
          ))}
        </div>
      )}
      {frame === "page" ? (
        <div className="mx-auto w-full max-w-[500px] overflow-hidden rounded-2xl border border-[#FAF8F5]/15 bg-[#FAF8F5] shadow-lg">
          <iframe key={current.embedUrl} title={title} src={current.embedUrl} width="500" height="620" className="h-[620px] w-full border-0" allow="autoplay; encrypted-media; picture-in-picture; web-share" />
        </div>
      ) : (
        <div
          className={
            frame === "vertical"
              ? "mx-auto aspect-[9/16] w-[min(100%,420px,calc(82dvh*9/16))] overflow-hidden rounded-2xl bg-[#141B24] shadow-lg"
              : "aspect-video w-full overflow-hidden rounded-2xl bg-[#141B24]"
          }
        >
          <iframe
            key={current.embedUrl}
            title={title}
            src={current.embedUrl}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      )}
      <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#FAF8F5]/80">
        <span>¿No se ve el reproductor de {current.label}?</span>
        <a href={current.watchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-semibold text-[#C88A36] hover:underline">
          Ver directo en {current.label}
          <ArrowUpRight className="size-3.5" aria-hidden />
        </a>
      </div>
    </div>
  );
}
