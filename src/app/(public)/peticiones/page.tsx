import { Lock, ShieldCheck, Sparkles } from "lucide-react";
import { PrayerRequestForm } from "@/components/forms/PrayerRequestForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Peticiones de oración",
  description:
    "Envía tu petición de oración de forma privada y gratuita. El equipo de intercesión del Ministerio Gloria y Fuego orará por ti.",
  path: "/peticiones",
});

export default function PeticionesPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F2EFE9]/75 to-[#EEF3F0] py-14 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_18%,rgba(200,138,54,0.16),transparent_44%),radial-gradient(ellipse_at_12%_88%,rgba(74,107,93,0.12),transparent_46%)]"
        />

        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.15fr] lg:gap-12">
          {/* Columna izquierda: mensaje pastoral cálido */}
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#4A6B5D] uppercase backdrop-blur-md">
              <Sparkles className="size-3.5 text-[#C88A36]" aria-hidden />
              Oramos contigo
            </p>

            <h1 className="font-serif text-4xl leading-[1.1] font-semibold text-[#1F2421] sm:text-5xl">
              No caminas solo. <span className="text-[#1B365D] italic">Estamos aquí para orar por ti.</span>
            </h1>

            <p className="text-base leading-8 text-[#525B56]">
              <strong className="font-semibold text-[#1F2421]">
                La oración es gratuita. La colaboración es voluntaria.
              </strong>{" "}
              Cualquiera que sea la carga, enfermedad, decisión familiar o motivo de gratitud que hoy traigas delante de Dios, nuestro equipo de intercesión estará honrado de presentarlo en oración.
            </p>

            <blockquote className="rounded-3xl border border-[#4A6B5D]/18 bg-[#EEF3F0] p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.10)]">
              <p className="font-serif text-lg leading-relaxed text-[#1F2421] italic">
                “Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús.”
              </p>
              <footer className="mt-3 text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">
                Filipenses 4:6-7 (RVR1960)
              </footer>
            </blockquote>

            <div className="space-y-3 rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5]/85 p-5 backdrop-blur-md">
              <p className="flex items-center gap-2.5 text-sm font-semibold text-[#1B365D]">
                <Lock className="size-4 text-[#C88A36]" aria-hidden />
                Compromiso total de confidencialidad
              </p>
              <p className="flex items-start gap-2.5 text-xs leading-6 text-[#525B56]">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#4A6B5D]" aria-hidden />
                Las peticiones son estrictamente privadas para el equipo pastoral e intercesores autorizados. Nunca se publican ni se indexan en buscadores.
              </p>
            </div>
          </div>

          {/* Columna derecha: formulario en tarjeta translúcida */}
          <div className="rounded-3xl border border-[#1B365D]/12 bg-[#FAF8F5]/90 p-6 shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)] backdrop-blur-md sm:p-9">
            <div className="mb-6 border-b border-[#1B365D]/10 pb-5">
              <h2 className="font-serif text-2xl font-semibold text-[#1F2421]">Cuéntanos tu petición</h2>
              <p className="mt-1 text-sm text-[#525B56]">
                Al enviar, recibirás aquí una confirmación. WhatsApp solo se abrirá si pulsas su botón y confirmas el mensaje allí.
              </p>
            </div>
            <PrayerRequestForm />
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
