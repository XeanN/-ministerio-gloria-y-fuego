import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen, Calendar, Heart, User } from "lucide-react";
import { getSermon } from "@/lib/content/public-data";
import { normalizeVideoEmbedUrl } from "@/lib/content/video";

export const dynamic = "force-dynamic";

export default async function SermonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getSermon(slug);
  if (!item) notFound();
  const embedUrl = normalizeVideoEmbedUrl(item.videoUrl);
  if (!embedUrl) notFound();

  return (
    <>
      <section className="bg-[#FAF8F5] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Link
            href="/predicas"
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#F2EFE9] px-4 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Volver a Prédicas
          </Link>

          <div className="mt-6 space-y-3">
            {item.scripture && (
              <span className="inline-flex rounded-full bg-[#EEF3F0] px-3.5 py-1 text-xs font-semibold text-[#385448]">
                Pasaje base · {item.scripture}
              </span>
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

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={item.scripture ? `/biblia?ref=${encodeURIComponent(item.scripture)}` : "/biblia"}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
            >
              <BookOpen className="size-4" aria-hidden />
              {item.scripture ? `Leer ${item.scripture} en la Biblia` : "Abrir Biblia RVR1960"}
            </Link>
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
