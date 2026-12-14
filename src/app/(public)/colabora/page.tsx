import Link from "next/link";
import { ArrowRight, HeartHandshake, ScrollText, ShieldCheck, Sparkles } from "lucide-react";
import { DonationTabs } from "@/components/donations/DonationTabs";
import { getPublicSettings } from "@/lib/content/settings";
import { pageMetadata } from "@/lib/seo";
import { getSectionImages } from "@/lib/content/section-images";
import { siteConfig } from "@/lib/site";

// Las cuentas se editan en /admin/configuracion (site.ts como respaldo).
export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Colabora",
  description:
    "La oración es gratuita y la colaboración es voluntaria. Canales nacionales (Yape, Plin, BCP, Interbank) e internacionales (USD) del Ministerio Gloria y Fuego.",
  path: "/colabora",
});

const stewardshipPoints = [
  {
    icon: HeartHandshake,
    title: "Sostenimiento de la casa de oración",
    text: "Cada aporte voluntario ayuda a cubrir el alquiler y cuidado del espacio donde nos reunimos en Av. Samuel Alcázar 348, Rímac.",
  },
  {
    icon: Sparkles,
    title: "Alcance y transmisiones",
    text: "Permite mantener el equipamiento audiovisual y los recursos digitales gratuitos disponibles para familias dentro y fuera de Lima.",
  },
  {
    icon: ScrollText,
    title: "Transparencia y orden",
    text: "Administración clara y responsable ante Dios y ante la comunidad, sin presiones ni compromisos obligatorios.",
  },
] as const;

export default async function ColaboraPage() {
  const [{ donationAccounts }, images] = await Promise.all([getPublicSettings(), getSectionImages()]);
  return (
    <>
      {/* Encabezado sereno con versículo bíblico */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F2EFE9]/75 to-[#EEF3F0]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_84%_18%,rgba(200,138,54,0.16),transparent_44%),radial-gradient(ellipse_at_12%_88%,rgba(74,107,93,0.12),transparent_46%)]"
        />

        <div className="mx-auto max-w-5xl px-5 py-14 text-center sm:px-8 md:py-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase backdrop-blur-md">
            <ShieldCheck className="size-4 text-[#C88A36]" aria-hidden />
            Siembra voluntaria y transparente
          </p>

          <h1 className="mt-5 font-serif text-4xl leading-[1.12] font-semibold text-[#1F2421] sm:text-5xl">
            La oración es gratuita. <span className="text-[#1B365D] italic">La colaboración es voluntaria.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#525B56] sm:text-lg">
            Nadie necesita dar dinero para recibir oración, consejo o participar en nuestra comunidad. Si Dios pone en tu corazón apoyar este ministerio, aquí tienes nuestros canales oficiales.
          </p>

          <blockquote className="mx-auto mt-8 max-w-2xl rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5]/85 px-6 py-5 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] backdrop-blur-md sm:px-8">
            <p className="font-serif text-lg leading-relaxed text-[#1F2421] italic sm:text-xl">
              “Cada uno dé como propuso en su corazón: no con tristeza, ni por necesidad, porque Dios ama al dador alegre.”
            </p>
            <footer className="mt-2 text-xs font-semibold tracking-[0.16em] text-[#C88A36] uppercase">
              2 Corintios 9:7 (RVR1960)
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Separador curvo hacia Arena Suave */}
      <div aria-hidden className="-mt-1 bg-[#EEF3F0] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,24 C420,76 1020,0 1440,42 L1440,72 L0,72 Z" className="fill-[#F2EFE9]" />
        </svg>
      </div>

      {/* Selector interactivo Nacional vs Internacional */}
      <section aria-label="Canales de colaboración" className="bg-[#F2EFE9] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <DonationTabs accounts={donationAccounts} qrImage={images.colaboraQr || siteConfig.donationQrImage} />
        </div>
      </section>

      {/* Separador curvo hacia Verde Salvia Muy Claro */}
      <div aria-hidden className="-mt-1 bg-[#F2EFE9] leading-none">
        <svg viewBox="0 0 1440 72" fill="none" className="h-9 w-full sm:h-14" preserveAspectRatio="none">
          <path d="M0,40 C380,4 1060,72 1440,26 L1440,72 L0,72 Z" className="fill-[#EEF3F0]" />
        </svg>
      </div>

      {/* Transparencia y propósito */}
      <section aria-labelledby="proposito-ofrenda" className="bg-[#EEF3F0] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#4A6B5D] uppercase">Cuidado fiel</p>
              <h2 id="proposito-ofrenda" className="mt-2 font-serif text-3xl font-semibold text-[#1F2421]">
                ¿Cómo bendice tu colaboración?
              </h2>
            </div>
            <Link
              href="/peticiones"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#1B365D] hover:underline"
            >
              ¿Necesitas oración sin costo? Escríbenos aquí
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {stewardshipPoints.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]"
              >
                <span className="flex size-11 items-center justify-center rounded-2xl bg-[#EEF3F0] text-[#4A6B5D]">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#1F2421]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#525B56]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Separador curvo hacia Footer */}
      <div aria-hidden className="-mt-1 bg-[#EEF3F0] leading-none">
        <svg viewBox="0 0 1440 64" fill="none" className="h-8 w-full sm:h-12" preserveAspectRatio="none">
          <path d="M0,32 C360,68 1080,0 1440,36 L1440,64 L0,64 Z" className="fill-[#1B365D]" />
        </svg>
      </div>
    </>
  );
}
