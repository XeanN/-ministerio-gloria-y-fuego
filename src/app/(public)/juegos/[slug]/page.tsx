import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import { Trivia } from "@/components/games/trivia";
import { getPublishedGame } from "@/lib/content/public-data";

export const dynamic = "force-dynamic";

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = await getPublishedGame(slug);
  if (!game) notFound();

  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F2EFE9]/75 to-[#EEF3F0]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_18%,rgba(200,138,54,0.16),transparent_44%),radial-gradient(ellipse_at_12%_88%,rgba(74,107,93,0.12),transparent_46%)]"
        />

        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/juegos"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 text-sm font-semibold text-[#1B365D] backdrop-blur-md transition hover:bg-[#EEF3F0]"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Volver a Juegos
            </Link>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase backdrop-blur-md">
              <Gamepad2 className="size-3.5 text-[#C88A36]" aria-hidden />
              Actividad bíblica
            </span>
          </div>

          <h1 className="mt-6 font-serif text-3xl leading-[1.12] font-semibold text-[#1F2421] sm:text-5xl">
            {game.title}
          </h1>
          {game.description && (
            <p className="mt-4 max-w-2xl text-base leading-8 text-[#525B56] sm:text-lg">{game.description}</p>
          )}
        </div>
      </section>

      <div aria-hidden className="-mt-1 bg-[#EEF3F0] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,26 C420,76 1020,0 1440,42 L1440,72 L0,72 Z" className="fill-[#F2EFE9]" />
        </svg>
      </div>

      <section className="bg-[#F2EFE9] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Trivia title={game.title} questions={game.questions} />
        </div>
      </section>

      <div aria-hidden className="-mt-1 bg-[#F2EFE9] leading-none">
        <svg viewBox="0 0 1440 64" fill="none" className="h-8 w-full sm:h-12" preserveAspectRatio="none">
          <path d="M0,32 C360,68 1080,0 1440,36 L1440,64 L0,64 Z" className="fill-[#1B365D]" />
        </svg>
      </div>
    </>
  );
}
