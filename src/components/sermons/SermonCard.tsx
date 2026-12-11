"use client";
// Tarjeta de prédica individual: miniatura, metadatos, punto clave y acciones.
// Consumido por: SermonsArchive. Recibe onPlay para abrir el modal de video.

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Play, Share2 } from "lucide-react";
import { getSermonStudyGuide } from "@/lib/content/study-helpers";
import { estimateSermonTag, sermonShareUrl, type SermonListItem } from "./sermons-types";
import { isRemoteImage } from "@/lib/media/r2-public-url";

type Props = {
  sermon: SermonListItem;
  onPlay: (sermon: SermonListItem) => void;
  /** Imagen general de /admin/configuracion cuando la prédica no tiene miniatura propia. */
  fallbackImage: string;
};

export function SermonCard({ sermon, onPlay, fallbackImage }: Props) {
  const image = sermon.coverUrl || fallbackImage;
  const guide = getSermonStudyGuide(sermon);
  const bibleHref = sermon.scripture
    ? `/biblia?ref=${encodeURIComponent(sermon.scripture)}`
    : "/biblia";

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)]">
      <div>
        <div className="relative aspect-video overflow-hidden bg-[#1B365D]">
          <Image
            src={image}
            unoptimized={isRemoteImage(image)}
            alt={sermon.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/85 via-[#1B365D]/20 to-transparent"
          />
          <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#FAF8F5]/90 px-3 py-1 text-[11px] font-semibold text-[#1B365D] backdrop-blur-md">
              {guide.theme}
            </span>
            <span className="rounded-full bg-[#1B365D]/75 px-3 py-1 text-[11px] font-medium text-[#FAF8F5] backdrop-blur-md">
              {estimateSermonTag(sermon)}
            </span>
          </div>
          {sermon.embedUrl && (
            <button
              type="button"
              onClick={() => onPlay(sermon)}
              aria-label={`Reproducir ${sermon.title}`}
              className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#C88A36] text-[#FAF8F5] shadow-lg transition hover:scale-110 hover:bg-[#B07628]"
            >
              <Play className="ml-0.5 size-6 fill-current" aria-hidden />
            </button>
          )}
        </div>

        <div className="p-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#525B56]">
            {sermon.speaker && (
              <span className="font-semibold text-[#1B365D]">{sermon.speaker}</span>
            )}
            {sermon.publishedAt && (
              <span>{new Date(sermon.publishedAt).toLocaleDateString("es-PE", { timeZone: "America/Lima" })}</span>
            )}
          </div>
          <h2 className="mt-2 font-serif text-xl font-semibold text-[#1F2421] group-hover:text-[#1B365D]">
            <Link href={`/predicas/${sermon.slug}`}>{sermon.title}</Link>
          </h2>
          <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-[#525B56]">
            {sermon.description || "Mensaje bíblico compartido en la comunidad Gloria y Fuego."}
          </p>

          <div className="mt-4 rounded-2xl bg-[#EEF3F0]/80 p-3.5">
            <p className="text-[11px] font-semibold tracking-wider text-[#4A6B5D] uppercase">
              Punto clave
            </p>
            <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#1F2421]">
              {guide.keyPoints[0]}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1B365D]/8 px-6 py-4">
        <div className="flex items-center gap-3">
          <Link
            href={bibleHref}
            className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-[#4A6B5D] hover:underline"
          >
            <BookOpen className="size-3.5" aria-hidden />
            {sermon.scripture ?? "Biblia"}
          </Link>
          <a
            href={sermonShareUrl(sermon)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Compartir ${sermon.title} por WhatsApp`}
            className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-[#525B56] hover:text-[#1B365D]"
          >
            <Share2 className="size-3.5 text-[#C88A36]" aria-hidden />
            Compartir
          </a>
        </div>
        <Link
          href={`/predicas/${sermon.slug}`}
          className="inline-flex min-h-11 items-center gap-1 rounded-full bg-[#F2EFE9] px-4 text-xs font-semibold text-[#1B365D] transition group-hover:bg-[#1B365D] group-hover:text-[#FAF8F5]"
        >
          Ver guía
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
