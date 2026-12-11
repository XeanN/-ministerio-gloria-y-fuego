import Link from "next/link";
import { ArrowRight, Calendar, Gamepad2, Sparkles } from "lucide-react";
import { BibleTriviaGame } from "@/components/games/BibleTriviaGame";
import { FaithWheelGame } from "@/components/games/FaithWheelGame";
import { QuickBibleChallenge } from "@/components/games/QuickBibleChallenge";
import { getPublishedGames, getUpcomingEvents } from "@/lib/content/public-data";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Juegos bíblicos",
  description:
    "Ruleta de la Fe y Trivia Bíblica por niveles para aprender las Escrituras en familia, clases de niños y grupos de jóvenes.",
  path: "/juegos",
});

export default async function GamesPage() {
  const [activities, cmsGames] = await Promise.all([getUpcomingEvents(), getPublishedGames()]);

  return (
    <>
      {/* Hero lúdico y sereno */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F2EFE9]/75 to-[#EEF3F0]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(200,138,54,0.18),transparent_44%),radial-gradient(ellipse_at_12%_88%,rgba(27,54,93,0.10),transparent_46%)]"
        />

        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20 lg:px-12">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase backdrop-blur-md">
            <Gamepad2 className="size-4 text-[#C88A36]" aria-hidden />
            Más Impulso Play · Aprender en familia
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] font-semibold text-[#1F2421] sm:text-5xl">
            Juegos bíblicos para compartir la fe con alegría
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[#525B56] sm:text-lg">
            Dinámicas interactivas diseñadas para clases de niños, noches familiares y encuentros de jóvenes.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#ruleta"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#C88A36] px-6 text-sm font-semibold text-[#FAF8F5] shadow-[0_10px_28px_-10px_rgba(200,138,54,0.55)] transition hover:bg-[#B07628]"
            >
              <Sparkles className="size-4" aria-hidden />
              Jugar Ruleta de la Fe
            </a>
            <a
              href="#trivia"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/18 bg-[#FAF8F5]/85 px-6 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"
            >
              Ir a Trivia Bíblica
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href="#desafio-rapido"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#4A6B5D]/20 bg-[#EEF3F0] px-6 text-sm font-semibold text-[#385448] transition hover:bg-[#4A6B5D] hover:text-[#FAF8F5]"
            >
              Modo rápido con reloj
            </a>
          </div>
        </div>
      </section>

      {/* Separador curvo hacia Arena Suave */}
      <div aria-hidden className="-mt-1 bg-[#EEF3F0] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,26 C420,76 1020,0 1440,42 L1440,72 L0,72 Z" className="fill-[#F2EFE9]" />
        </svg>
      </div>

      {/* Juegos interactivos */}
      <section className="bg-[#F2EFE9] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-5 sm:px-8 lg:px-12">
          <FaithWheelGame />
          <BibleTriviaGame />
          <QuickBibleChallenge />

          {cmsGames.length > 0 && (
            <div className="pt-4">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#4A6B5D] uppercase">Más actividades</p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1F2421] sm:text-3xl">
                Trivias publicadas por el equipo
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cmsGames.map((game) => (
                  <Link
                    href={`/juegos/${game.slug}`}
                    key={game.id}
                    className="group rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] transition hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)]"
                  >
                    <h3 className="font-serif text-xl font-semibold text-[#1F2421] group-hover:text-[#1B365D]">
                      {game.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#525B56]">
                      {game.description || "Actividad bíblica para compartir y aprender juntos."}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A6B5D]">
                      Jugar
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {activities.length > 0 && (
            <section className="rounded-3xl border border-[#4A6B5D]/15 bg-[#EEF3F0] p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-[#1F2421]">
                <Calendar className="size-5 text-[#4A6B5D]" aria-hidden />
                Encuentros próximos
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {activities.map((event) => (
                  <li key={event.id}>
                    <Link
                      href="/actividades"
                      className="flex items-center justify-between rounded-2xl bg-[#FAF8F5] px-4 py-3 text-sm font-semibold text-[#1B365D] transition hover:bg-[#F2EFE9]"
                    >
                      <span>{event.title}</span>
                      <span className="text-xs text-[#525B56]">
                        {new Date(event.startsAt).toLocaleDateString("es-PE", { timeZone: "America/Lima" })}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </section>

      {/* Separador curvo hacia Footer */}
      <div aria-hidden className="-mt-1 bg-[#F2EFE9] leading-none">
        <svg viewBox="0 0 1440 64" fill="none" className="h-8 w-full sm:h-12" preserveAspectRatio="none">
          <path d="M0,32 C360,68 1080,0 1440,36 L1440,64 L0,64 Z" className="fill-[#1B365D]" />
        </svg>
      </div>
    </>
  );
}
