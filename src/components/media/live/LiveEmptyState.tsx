// Estado de /en-vivo cuando aún no hay YouTube ni Facebook configurados en /admin/configuracion.
// Sin dependencias externas. Usado por: LiveStreamPlayer.tsx.

import Link from "next/link";
import { Radio } from "lucide-react";

export function LiveEmptyState() {
  return (
    <div className="relative flex min-h-[340px] w-full flex-col md:aspect-video items-start justify-center overflow-hidden rounded-3xl bg-[#1B365D] p-7 text-[#FAF8F5] sm:p-10">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(200,138,54,0.22),transparent_55%)]" />
      <span className="relative flex size-14 items-center justify-center rounded-full border border-[#C88A36]/40 bg-[#FAF8F5]/8">
        <Radio className="size-6 text-[#C88A36]" aria-hidden />
      </span>
      <p className="relative mt-6 text-xs font-semibold tracking-[0.2em] text-[#C88A36] uppercase">En vivo</p>
      <h2 className="relative mt-2 max-w-lg font-serif text-3xl font-medium">Acompáñanos desde donde estés</h2>
      <p className="relative mt-3 max-w-md text-sm leading-7 text-[#FAF8F5]/80">
        Estamos preparando el acceso directo a nuestras transmisiones. Mientras tanto, puedes compartir con nosotros tu petición de oración.
      </p>
      <Link href="/peticiones" className="relative mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#C88A36] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#B07628]">
        Enviar petición ahora
      </Link>
    </div>
  );
}
