import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Heart, MapPin, Radio, Sparkles } from "lucide-react";
import { getPublicSchedule } from "@/lib/content/settings";
import { getSectionImages } from "@/lib/content/section-images";
import { isRemoteImage } from "@/lib/media/r2-public-url";

export async function Hero() {
  const [[sundaySchedule], images] = await Promise.all([getPublicSchedule(), getSectionImages()]);

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F2EFE9]/75 to-[#1B365D]/10 text-[#1F2421]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_24%,rgba(200,138,54,0.18),transparent_44%),radial-gradient(ellipse_at_12%_88%,rgba(74,107,93,0.14),transparent_48%),radial-gradient(ellipse_at_92%_85%,rgba(27,54,93,0.12),transparent_42%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-28 right-[6%] -z-10 size-80 rounded-full border border-[#C88A36]/20 sm:size-[28rem]"
      />

      <div className="mx-auto grid min-h-[min(740px,calc(100svh-4.5rem))] max-w-7xl items-center gap-12 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14 lg:px-12 lg:py-20">
        <div className="relative z-10 flex flex-col items-start gap-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] backdrop-blur-md">
            <Sparkles className="size-3.5 text-[#C88A36]" aria-hidden />
            Casa de oración · Rímac, Lima
          </p>

          <h1 className="max-w-2xl font-serif text-[2.55rem] leading-[1.08] font-medium tracking-tight text-[#1F2421] sm:text-5xl lg:text-[3.75rem]">
            Un lugar para buscar a Dios,{" "}
            <span className="text-[#1B365D] italic">juntos.</span>
          </h1>

          <p className="max-w-xl text-base leading-7 text-[#525B56] sm:text-lg sm:leading-8">
            Un hogar de fe, oración y Palabra viva en Lima. Aquí caminamos contigo y tu familia en cada etapa de la vida, con cercanía y paz.
          </p>

          <div className="flex w-full flex-col gap-3.5 pt-1 sm:w-auto sm:flex-row">
            <Link
              href="/peticiones"
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#4A6B5D] px-7 text-sm font-semibold text-[#FAF8F5] shadow-[0_12px_32px_-12px_rgba(27,54,93,0.35)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#385448] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#4A6B5D]"
            >
              <Heart className="size-4 text-[#C88A36] transition-transform group-hover:scale-110" aria-hidden />
              Necesito oración
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>

            <Link
              href="/en-vivo"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-[#1B365D]/18 bg-[#FAF8F5]/80 px-7 text-sm font-semibold text-[#1B365D] shadow-[0_10px_30px_-15px_rgba(27,54,93,0.15)] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#EEF3F0] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#1B365D]"
            >
              <Radio className="size-4 text-[#C88A36]" aria-hidden />
              Ver transmisión en vivo
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm text-[#525B56]">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-[#4A6B5D]" aria-hidden />
              Av. Samuel Alcázar 348, Rímac
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-[#C88A36] sm:inline-block" aria-hidden />
            <span>Abierto para ti y tu familia</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
          <div
            aria-hidden
            className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-[#EEF3F0] via-[#F2EFE9] to-[#C88A36]/20"
          />

          <div className="relative aspect-[4/4.3] overflow-hidden rounded-3xl border border-[#FAF8F5]/80 bg-[#F2EFE9] shadow-[0_20px_50px_-15px_rgba(27,54,93,0.22)]">
            <Image
              src={images.heroImage} unoptimized={isRemoteImage(images.heroImage)}
              alt="Comunidad del Ministerio Gloria y Fuego reunida en oración y alabanza"
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 44vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/45 via-transparent to-[#FAF8F5]/10"
            />

            <div className="absolute top-4 right-4 flex items-center gap-2.5 rounded-full border border-[#FAF8F5]/35 bg-[#FAF8F5]/85 px-3.5 py-2 shadow-[0_10px_30px_-10px_rgba(27,54,93,0.22)] backdrop-blur-md">
              <span className="relative size-6 overflow-hidden rounded-full border border-[#C88A36]/50">
                <Image
                  src="/images/logo-ministerio-gloria-y-fuego.jpg"
                  alt=""
                  fill
                  sizes="24px"
                  className="object-cover"
                />
              </span>
              <span className="text-xs font-semibold text-[#1B365D]">Gloria y Fuego</span>
            </div>
          </div>

          <div className="relative z-10 mx-3 -mt-12 rounded-2xl border border-[#FAF8F5]/75 bg-[#FAF8F5]/85 p-5 shadow-[0_20px_50px_-15px_rgba(27,54,93,0.2)] backdrop-blur-md sm:mx-6 sm:-mt-14 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#4A6B5D] uppercase">
                  <Calendar className="size-3.5 text-[#C88A36]" aria-hidden />
                  {sundaySchedule ? `${sundaySchedule.day} · ${sundaySchedule.time}` : "Domingos · 9:00 a. m. – 1:00 p. m."}
                </p>
                <p className="mt-2 font-serif text-lg font-medium text-[#1F2421] sm:text-xl">
                  La oración es gratuita.
                </p>
                <p className="mt-0.5 text-sm text-[#525B56]">
                  La colaboración es voluntaria. La comunidad es para todos.
                </p>
              </div>
              <span
                aria-hidden
                className="hidden size-11 shrink-0 items-center justify-center rounded-2xl bg-[#EEF3F0] text-[#4A6B5D] sm:flex"
              >
                <Heart className="size-5 text-[#C88A36]" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
