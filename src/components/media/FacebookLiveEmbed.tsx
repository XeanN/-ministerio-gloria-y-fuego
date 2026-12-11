"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Radio } from "lucide-react";
import { isRemoteImage } from "@/lib/media/r2-public-url";

type FacebookLiveEmbedProps = {
  pageUrl: string | null;
  title?: string;
  /** Horario principal ya formateado (desde /admin/configuracion o site.ts). */
  scheduleLabel?: string;
  /** Imagen del reproductor (R2 desde /admin/configuracion o la de /public/images). */
  posterSrc?: string;
};

/**
 * Contenedor audiovisual sereno para transmisiones en vivo de Facebook.
 * Ofrece portada elegante y acceso directo sin exponer mensajes técnicos crudos.
 */
export function FacebookLiveEmbed({ pageUrl, title = "Transmisión en vivo en Facebook", scheduleLabel = "Domingos · 9:00 a. m. – 1:00 p. m.", posterSrc = "/images/reunion-gloria-y-fuego.jpeg" }: FacebookLiveEmbedProps) {
  const [showEmbed, setShowEmbed] = useState(false);

  if (!pageUrl) {
    return (
      <div className="relative flex aspect-video min-h-[340px] w-full flex-col items-start justify-center overflow-hidden rounded-3xl bg-[#1B365D] p-7 text-[#FAF8F5] sm:p-10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(200,138,54,0.22),transparent_55%)]"
        />
        <span className="relative flex size-14 items-center justify-center rounded-full border border-[#C88A36]/40 bg-[#FAF8F5]/8">
          <Radio className="size-6 text-[#C88A36]" aria-hidden />
        </span>
        <p className="relative mt-6 text-xs font-semibold tracking-[0.2em] text-[#C88A36] uppercase">En vivo</p>
        <h2 className="relative mt-2 max-w-lg font-serif text-3xl font-medium">Acompáñanos desde donde estés</h2>
        <p className="relative mt-3 max-w-md text-sm leading-7 text-[#FAF8F5]/80">
          Estamos preparando el acceso directo a nuestras transmisiones. Mientras tanto, puedes compartir con nosotros tu petición de oración.
        </p>
        <Link
          href="/peticiones"
          className="relative mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#C88A36] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#B07628]"
        >
          Enviar petición ahora
        </Link>
      </div>
    );
  }

  const src = `https://www.facebook.com/plugins/page.php?${new URLSearchParams({
    href: pageUrl,
    tabs: "timeline",
    width: "500",
    height: "620",
    small_header: "false",
    adapt_container_width: "true",
    hide_cover: "false",
  })}`;

  if (!showEmbed) {
    return (
      <div className="relative flex aspect-video min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-3xl bg-[#1B365D] p-6 text-[#FAF8F5] sm:p-10">
        <Image
          src={posterSrc} unoptimized={isRemoteImage(posterSrc)}
          alt="Transmisión dominical del Ministerio Gloria y Fuego"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 70vw"
          className="object-cover opacity-45"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-[#1B365D] via-[#1B365D]/65 to-[#1B365D]/35"
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F5]/20 bg-[#FAF8F5]/12 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#FAF8F5] backdrop-blur-md">
            <span className="size-2 rounded-full bg-[#C88A36]" aria-hidden />
            Facebook Live Oficial
          </span>
          <span className="rounded-full bg-[#1B365D]/70 px-3.5 py-1 text-xs font-medium text-[#FAF8F5]/85 backdrop-blur-md">
            {scheduleLabel}
          </span>
        </div>

        <div className="relative z-10 max-w-2xl space-y-4">
          <h2 className="font-serif text-3xl leading-snug font-medium text-[#FAF8F5] sm:text-4xl">
            {title}
          </h2>
          <p className="text-sm leading-7 text-[#FAF8F5]/85 sm:text-base">
            Conéctate con nuestra transmisión dominical en vivo o revisa los cultos recientes directamente desde la página oficial del Ministerio Gloria y Fuego.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => setShowEmbed(true)}
              className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-[#C88A36] px-6 text-sm font-semibold text-[#FAF8F5] shadow-[0_12px_30px_-10px_rgba(200,138,54,0.65)] transition hover:bg-[#B07628]"
            >
              <Radio className="size-4" aria-hidden />
              Cargar reproductor aquí
            </button>
            <a
              href={pageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#FAF8F5]/30 bg-[#FAF8F5]/12 px-6 text-sm font-semibold text-[#FAF8F5] backdrop-blur-md transition hover:bg-[#FAF8F5]/22"
            >
              Abrir en Facebook Live
              <ExternalLink className="size-4 text-[#C88A36]" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="mx-auto w-full max-w-[500px] overflow-hidden rounded-2xl border border-[#FAF8F5]/15 bg-[#FAF8F5] shadow-lg">
        <iframe
          title={title}
          src={src}
          width="500"
          height="620"
          className="h-[620px] w-full border-0"
          loading="lazy"
          allow="encrypted-media; picture-in-picture; web-share"
        />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#FAF8F5]/80">
        <span>¿Tu navegador bloquea el recuadro de Facebook?</span>
        <a
          href={pageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[#C88A36] hover:underline"
        >
          Ver directo en Facebook
          <ArrowUpRight className="size-3.5" aria-hidden />
        </a>
      </div>
    </div>
  );
}
