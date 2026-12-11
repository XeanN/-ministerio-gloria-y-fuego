import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen, Calendar, Heart, Lightbulb, MessageSquareHeart, Share2, User } from "lucide-react";
import { getSermon } from "@/lib/content/public-data";
import { buildWhatsAppShareUrl, getSermonStudyGuide } from "@/lib/content/study-helpers";
import { normalizeVideoEmbedUrl } from "@/lib/content/video";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function SermonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getSermon(slug);
  if (!item) notFound();
  const embedUrl = normalizeVideoEmbedUrl(item.videoUrl);
  if (!embedUrl) notFound();

  const guide = getSermonStudyGuide(item);
  const bibleHref = item.scripture ? `/biblia?ref=${encodeURIComponent(item.scripture)}` : "/biblia";
  const detailUrl = new URL(`/predicas/${item.slug}`, siteConfig.url).toString();
  const shareUrl = buildWhatsAppShareUrl(
    `Te comparto esta prédica del Ministerio Gloria y Fuego: "${item.title}"${item.scripture ? ` (${item.scripture})` : ""} — ${detailUrl}`,
  );

  return (
    <>
      <section className="bg-[#FAF8F5] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/predicas"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F2EFE9] px-4 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Volver a Prédicas
            </Link>
            <span className="rounded-full bg-[#C88A36]/15 px-3.5 py-1.5 text-xs font-semibold text-[#8A5A19]">
              Serie · {guide.theme}
            </span>
          </div>

          <div className="mt-6 space-y-3">
            {item.scripture && (
              <Link
                href={bibleHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3F0] px-3.5 py-1 text-xs font-semibold text-[#385448] transition hover:bg-[#4A6B5D] hover:text-[#FAF8F5]"
              >
                <BookOpen className="size-3.5" aria-hidden />
                Pasaje base · {item.scripture}
              </Link>
            )}
            <h1 className="font-serif text-3xl leading-tight font-semibold text-[#1F2421] sm:text-5xl">
              {item.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-[#525B56]">
              {item.speaker && (
                <span className="inline-flex items-center gap-1.5 font-medium text-[#1B365D]">
                  <User className="size-4 text-[#C88A36]" aria-hidden />
                  {item.speaker}
                </span>
              )}
              {item.publishedAt && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-4 text-[#4A6B5D]" aria-hidden />
                  {new Date(item.publishedAt).toLocaleDateString("es-PE", {
                    timeZone: "America/Lima",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              )}
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-[#1B365D]/15 bg-[#1B365D] p-3 shadow-[0_20px_50px_-15px_rgba(27,54,93,0.25)] sm:p-4">
            <div className="aspect-video overflow-hidden rounded-2xl bg-[#141B24]">
              <iframe
                src={embedUrl}
                title={item.title}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          {item.description && (
            <div className="mt-8 rounded-3xl border border-[#1B365D]/10 bg-[#F2EFE9] p-6 sm:p-8">
              <p className="text-base leading-8 text-[#1F2421]">{item.description}</p>
            </div>
          )}

          {/* Puntos clave y preguntas de reflexión */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-[#1B365D]/10 bg-[#F2EFE9] p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex size-10 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#C88A36]">
                  <Lightbulb className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">Resumen vivo</p>
                  <h2 className="font-serif text-xl font-semibold text-[#1F2421]">Puntos clave del mensaje</h2>
                </div>
              </div>
              <ol className="mt-5 space-y-3">
                {guide.keyPoints.map((point, index) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-2xl bg-[#FAF8F5] p-4 text-sm leading-6 text-[#1F2421]"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#1B365D] text-xs font-bold text-[#FAF8F5]">
                      {index + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ol>
            </article>

            <article className="rounded-3xl border border-[#4A6B5D]/15 bg-[#EEF3F0] p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex size-10 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#4A6B5D]">
                  <MessageSquareHeart className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">
                    Para conversar juntos
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-[#1F2421]">
                    Preguntas para familia o grupo
                  </h2>
                </div>
              </div>
              <ul className="mt-5 space-y-3">
                {guide.questions.map((question) => (
                  <li
                    key={question}
                    className="rounded-2xl bg-[#FAF8F5] p-4 text-sm leading-6 text-[#1F2421]"
                  >
                    {question}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={bibleHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
            >
              <BookOpen className="size-4" aria-hidden />
              {item.scripture ? `Leer ${item.scripture} en la Biblia` : "Abrir Biblia RVR1960"}
            </Link>
            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
            >
              <Share2 className="size-4 text-[#C88A36]" aria-hidden />
              Compartir por WhatsApp
            </a>
            <Link
              href="/peticiones"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#FAF8F5] px-6 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"
            >
              <Heart className="size-4 text-[#C88A36]" aria-hidden />
              Pedir oración sobre este mensaje
            </Link>
          </div>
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
