// Botones externos «Ver en YouTube Live» / «Ver en Facebook Live» (se abren en una pestaña nueva).
// Solo se muestran las plataformas configuradas. Consume: lib/media/live-sources. Usado por: LiveStreamPlayer.tsx y /en-vivo.

import { ExternalLink } from "lucide-react";
import type { LiveSource } from "@/lib/media/live-sources";

const STYLES = {
  dark: "border border-[#FAF8F5]/30 bg-[#FAF8F5]/12 text-[#FAF8F5] backdrop-blur-md hover:bg-[#FAF8F5]/22",
  light: "bg-[#1B365D] text-[#FAF8F5] shadow-[0_12px_30px_-12px_rgba(27,54,93,0.45)] hover:bg-[#284875]",
} as const;

export function LiveExternalButtons({ sources, tone = "dark" }: { sources: LiveSource[]; tone?: keyof typeof STYLES }) {
  if (sources.length === 0) return null;
  return (
    <>
      {sources.map((source) => (
        <a
          key={source.platform}
          href={source.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold transition ${STYLES[tone]}`}
        >
          Ver en {source.label} Live
          <ExternalLink className="size-4 text-[#C88A36]" aria-hidden />
        </a>
      ))}
    </>
  );
}
