import Link from "next/link";
import { ArrowLeft, BookOpen, Calendar, Clock, ExternalLink, FileText } from "lucide-react";
import { FramedImage } from "@/components/media/FramedImage";

type ContentDetailProps = {
  title: string;
  description?: string | null;
  body?: string;
  backHref: string;
  backLabel: string;
  publishedAt?: Date | null;
  showBibleLink?: boolean;
  metaBadge?: string;
  actionHref?: string;
  actionLabel?: string;
  children?: React.ReactNode;
  /** Portada subida a R2 desde el panel; se muestra sobre el artículo si existe. */
  coverUrl?: string | null;
};

export function ContentDetail({
  title,
  description,
  body = "",
  backHref,
  backLabel,
  publishedAt,
  showBibleLink = false,
  metaBadge,
  actionHref,
  actionLabel,
  children,
  coverUrl,
}: ContentDetailProps) {
  const paragraphs = body.split(/\n{2,}/).filter((p) => p.trim().length > 0);
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  const readingMinutes = words > 0 ? Math.max(1, Math.ceil(words / 180)) : null;

  return (
    <>
      <section className="bg-[#FAF8F5] py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Link
            href={backHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F2EFE9] px-4 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Volver a {backLabel}
          </Link>

          {coverUrl && (
            <div className="mt-8 overflow-hidden rounded-3xl">
              <FramedImage src={coverUrl} alt={title} priority layout="natural" maxHeightClass="max-h-[40rem]" sizes="(min-width: 768px) 768px, 100vw" />
            </div>
          )}
          <article className="mt-8 rounded-3xl border border-[#1B365D]/10 bg-[#F2EFE9]/55 p-6 shadow-[0_20px_50px_-15px_rgba(27,54,93,0.12)] sm:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#4A6B5D]">
              <span className="tracking-[0.16em] uppercase">Ministerio Gloria y Fuego</span>
              {metaBadge && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3F0] px-3 py-1 text-[#385448]">
                  <FileText className="size-3.5 text-[#C88A36]" aria-hidden />
                  {metaBadge}
                </span>
              )}
              {publishedAt && (
                <span className="inline-flex items-center gap-1 text-[#525B56]">
                  <Calendar className="size-3.5 text-[#C88A36]" aria-hidden />
                  {new Date(publishedAt).toLocaleDateString("es-PE", { timeZone: "America/Lima" })}
                </span>
              )}
              {readingMinutes && (
                <span className="inline-flex items-center gap-1 text-[#525B56]">
                  <Clock className="size-3.5 text-[#C88A36]" aria-hidden />
                  {readingMinutes} min de lectura
                </span>
              )}
            </div>

            <h1 className="mt-3 font-serif text-3xl leading-tight font-semibold text-[#1F2421] sm:text-5xl">
              {title}
            </h1>

            {description && (
              <blockquote className="mt-6 rounded-2xl border-l-4 border-[#4A6B5D] bg-[#EEF3F0] p-5 font-serif text-lg leading-8 text-[#1F2421] italic">
                {description}
              </blockquote>
            )}

            {paragraphs.length > 0 && (
              <div className="mt-8 space-y-5 font-serif text-lg leading-[1.85] text-[#1F2421]">
                {paragraphs.map((block, index) => {
                  const trimmed = block.trim();
                  const isQuote = trimmed.startsWith(">") || trimmed.startsWith("«") || trimmed.startsWith("“");
                  if (isQuote) {
                    return (
                      <blockquote
                        key={index}
                        className="rounded-2xl border-l-4 border-[#4A6B5D] bg-[#EEF3F0] px-5 py-4 text-[#1F2421] italic"
                      >
                        {trimmed.replace(/^>\s*/, "")}
                      </blockquote>
                    );
                  }
                  return (
                    <p key={index} className="whitespace-pre-wrap">
                      {trimmed}
                    </p>
                  );
                })}
              </div>
            )}

            {actionHref && actionLabel && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#1B365D]/10 bg-[#FAF8F5] p-5">
                <p className="text-sm leading-6 text-[#525B56]">
                  Recurso gratuito preparado por el equipo del ministerio para lectura o descarga.
                </p>
                <a
                  href={actionHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] shadow-[0_10px_28px_-10px_rgba(74,107,93,0.45)] transition hover:bg-[#385448]"
                >
                  {actionLabel}
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              </div>
            )}

            {showBibleLink && (
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#1B365D]/10 pt-6">
                <p className="text-sm text-[#525B56]">¿Deseas consultar el pasaje completo en la Escritura?</p>
                <Link
                  href="/biblia"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4A6B5D] px-5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
                >
                  <BookOpen className="size-4" aria-hidden />
                  Abrir Biblia RVR1960
                </Link>
              </div>
            )}
          </article>
          {children}
        </div>
      </section>

      <div aria-hidden className="-mt-1 bg-[#FAF8F5] leading-none">
        <svg viewBox="0 0 1440 64" fill="none" className="h-8 w-full sm:h-12" preserveAspectRatio="none">
          <path d="M0,32 C360,68 1080,0 1440,36 L1440,64 L0,64 Z" className="fill-[#1B365D]" />
        </svg>
      </div>
    </>
  );
}
