"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Radio } from "lucide-react";

type CommunityVideoPlayerProps = {
  src: string;
  poster: string;
  title: string;
  caption?: string;
};

export function CommunityVideoPlayer({ src, poster, title, caption }: CommunityVideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  if (unavailable) {
    return (
      <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-3xl bg-[#1B365D] p-6 text-[#FAF8F5]">
        <Image
          src={poster}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover opacity-35"
        />
        <div className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full bg-[#FAF8F5]/15 px-3.5 py-1.5 text-xs font-medium backdrop-blur-md">
          <Radio className="size-3.5 text-[#C88A36]" aria-hidden />
          Momentos de reunión
        </div>
        <div className="relative z-10 space-y-3">
          <p className="font-serif text-xl font-medium">{title}</p>
          <p className="text-sm leading-relaxed text-[#FAF8F5]/80">
            El video no pudo cargarse en este momento. Puedes acompañarnos en nuestras transmisiones en vivo cada domingo.
          </p>
          <Link
            href="/en-vivo"
            className="inline-flex min-h-11 items-center rounded-full bg-[#C88A36] px-5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#B07628]"
          >
            Ir a En Vivo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative min-h-72 w-full overflow-hidden rounded-3xl sm:aspect-[4/3] sm:min-h-0 bg-[#1B365D] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.18)]">
      {playing ? (
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          onError={() => setUnavailable(true)}
          className="absolute inset-0 size-full object-cover"
          aria-label={title}
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Reproducir video: ${title}`}
          className="relative flex size-full min-h-72 cursor-pointer flex-col justify-between gap-4 p-5 text-left sm:min-h-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A36] sm:p-6"
        >
          <Image
            src={poster}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/85 via-[#1B365D]/20 to-[#1B365D]/30 transition-opacity duration-300 group-hover:opacity-90"
          />

          <span className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full border border-[#FAF8F5]/25 bg-[#1B365D]/55 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#FAF8F5] backdrop-blur-md">
            <span className="size-2 rounded-full bg-[#C88A36]" aria-hidden />
            Video de comunidad
          </span>

          <span className="relative z-10 mx-auto flex size-16 items-center justify-center rounded-full border border-[#FAF8F5]/40 bg-[#C88A36]/95 text-[#FAF8F5] shadow-[0_12px_30px_-8px_rgba(200,138,54,0.65)] backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-[#B07628]">
            <Play className="ml-0.5 size-7 fill-current" aria-hidden />
          </span>

          <div className="relative z-10 flex items-end justify-between gap-4">
            <div>
              <p className="font-serif text-lg font-medium text-[#FAF8F5] sm:text-xl">{title}</p>
              {caption && <p className="mt-1 text-xs text-[#FAF8F5]/80 sm:text-sm">{caption}</p>}
            </div>
            <span className="shrink-0 rounded-full bg-[#FAF8F5]/15 px-3 py-1 text-xs font-medium text-[#FAF8F5] backdrop-blur-md">
              Reproducir
            </span>
          </div>
        </button>
      )}
    </div>
  );
}
