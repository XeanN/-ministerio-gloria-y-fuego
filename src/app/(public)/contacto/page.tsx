import { ArrowUpRight, CalendarDays, Camera, MapPin, MessageCircle, Music2, Navigation, Sparkles } from "lucide-react";
import { ContactMessageForm } from "@/components/forms/ContactMessageForm";
import { PendingNote } from "@/components/ui/pending-note";
import { pageMetadata } from "@/lib/seo";
import { siteConfig, whatsappLink } from "@/lib/site";
import { formatSchedule } from "@/features/admin-settings/fields";
import { getPublicSchedule } from "@/lib/content/settings";

export const metadata = pageMetadata({
  title: "Contacto",
  description: "Encuentra la casa de oración Gloria y Fuego en el Rímac o escríbenos por WhatsApp.",
  path: "/contacto",
});

function phoneLabel(number: string) {
  return number === "51946131892" ? "+51 946 131 892" : `+${number}`;
}

export default async function ContactoPage() {
  const schedule = await getPublicSchedule();
  const mapQuery = siteConfig.address ?? siteConfig.city;
  const wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(mapQuery)}&utm_source=gloria-y-fuego`;
  const whatsapp = whatsappLink("Hola, quisiera más información sobre el Ministerio Gloria y Fuego.");
  const socials = [
    { label: "Facebook", href: siteConfig.facebookUrl, icon: MessageCircle },
    { label: "Instagram", href: siteConfig.instagramUrl, icon: Camera },
    { label: "TikTok", href: siteConfig.tiktokUrl, icon: Music2 },
  ].filter((social) => social.href);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#FAF8F5] to-[#F2EFE9]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_86%_16%,rgba(200,138,54,0.13),transparent_43%),radial-gradient(ellipse_at_8%_92%,rgba(74,107,93,0.10),transparent_48%)]" />
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-18 lg:px-12">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#FAF8F5]/85 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] backdrop-blur-md">
            <Sparkles className="size-4 text-[#C88A36]" aria-hidden="true" />
            Estamos para servirte
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] font-semibold text-[#1F2421] sm:text-5xl lg:text-6xl">Visítanos o conversemos</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[#525B56] sm:text-lg">Será una alegría recibirte en nuestra casa de oración o responder tus consultas por WhatsApp.</p>
        </div>
      </section>

      <section className="bg-[#FAF8F5] pb-16 sm:pb-24">
        <div className="mx-auto grid max-w-7xl items-start gap-7 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:px-12">
          <div className="space-y-5">
            <article className="rounded-3xl border border-[#1B365D]/10 bg-[#F2EFE9] p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#1B365D]"><MapPin className="size-5 text-[#C88A36]" aria-hidden="true" /></span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">Casa de oración</p>
                  <h2 className="mt-1 font-serif text-xl font-semibold text-[#1F2421]">Nuestra dirección</h2>
                  <div className="mt-2 text-sm leading-6 text-[#525B56]">{siteConfig.address ? <strong className="font-semibold text-[#1B365D]">{siteConfig.address}</strong> : <PendingNote>Dirección exacta pendiente ({siteConfig.city}).</PendingNote>}</div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {siteConfig.mapsUrl && <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1B365D] px-4 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#284875]">Google Maps <ArrowUpRight className="size-3.5" aria-hidden="true" /></a>}
                    <a href={wazeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/15 bg-[#FAF8F5] px-4 text-xs font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"><Navigation className="size-3.5 text-[#4A6B5D]" aria-hidden="true" />Waze</a>
                  </div>
                </div>
              </div>
            </article>

            <article className="rounded-3xl border border-[#1B365D]/10 bg-[#EEF3F0] p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.10)] sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#4A6B5D]"><CalendarDays className="size-5 text-[#C88A36]" aria-hidden="true" /></span>
                <div className="w-full">
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">Horarios confirmados</p>
                  <h2 className="mt-1 font-serif text-xl font-semibold text-[#1F2421]">Reunión dominical</h2>
                  <ul className="mt-3 space-y-2">
                    {schedule.map((item) => (
                      <li key={`${item.day}-${item.time}-${item.label}`} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#FAF8F5] px-4 py-3 text-sm"><span className="font-semibold text-[#1B365D]">{item.label || "Reunión"}</span><span className="text-[#525B56]">{formatSchedule(item)}</span></li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs leading-5 text-[#525B56]">¿Necesitas coordinar otro horario? Escríbenos antes de visitarnos.</p>
                </div>
              </div>
            </article>

            <article className="rounded-3xl border border-[#1B365D]/10 bg-[#E8EEF5] p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.10)] sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#4A6B5D]"><MessageCircle className="size-5 text-[#4A6B5D]" aria-hidden="true" /></span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">Canal directo</p>
                  <h2 className="mt-1 font-serif text-xl font-semibold text-[#1F2421]">WhatsApp oficial</h2>
                  {whatsapp && siteConfig.whatsappNumber ? <><p className="mt-2 font-semibold text-[#1B365D]">{phoneLabel(siteConfig.whatsappNumber)}</p><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4A6B5D] px-5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]">Escríbenos <ArrowUpRight className="size-4" aria-hidden="true" /></a></> : <PendingNote className="mt-3">Número de WhatsApp pendiente.</PendingNote>}
                </div>
              </div>
            </article>

            <div className="rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-6 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.10)] sm:p-7">
              <h2 className="font-serif text-xl font-semibold text-[#1F2421]">Síguenos en redes</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {socials.map(({ label, href, icon: Icon }) => href && <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1B365D]/12 bg-[#F2EFE9] px-4 text-sm font-semibold text-[#1B365D] transition hover:bg-[#EEF3F0]"><Icon className="size-4 text-[#4A6B5D]" aria-hidden="true" />{label}<ArrowUpRight className="size-3.5 text-[#C88A36]" aria-hidden="true" /></a>)}
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#1B365D]/10 bg-[#F2EFE9] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]">
              <iframe title={`Mapa de ubicación: ${mapQuery}`} src={siteConfig.mapsEmbedUrl ?? `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`} className="aspect-[16/9] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>

          <aside className="rounded-3xl border border-[#1B365D]/10 bg-[#F2EFE9]/80 p-6 shadow-[0_20px_50px_-15px_rgba(27,54,93,0.16)] backdrop-blur-md sm:p-8 lg:sticky lg:top-24">
            <div className="mb-6">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase"><Sparkles className="size-4 text-[#C88A36]" aria-hidden="true" />Te leemos con gusto</p>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1F2421] sm:text-3xl">Envíanos un mensaje</h2>
              <p className="mt-2 text-sm leading-7 text-[#525B56]">Cuéntanos el motivo y prepararemos tu mensaje para continuar por WhatsApp.</p>
            </div>
            <ContactMessageForm whatsappNumber={siteConfig.whatsappNumber} />
            <p className="mt-5 border-t border-[#1B365D]/10 pt-4 text-xs leading-5 text-[#525B56]">No compartas información sensible. El mensaje se abre en WhatsApp para que revises su contenido antes de enviarlo.</p>
          </aside>
        </div>
      </section>

      <div aria-hidden="true" className="-mt-1 bg-[#FAF8F5] leading-none"><svg viewBox="0 0 1440 64" fill="none" className="h-8 w-full sm:h-12" preserveAspectRatio="none"><path d="M0,32 C360,68 1080,0 1440,36 L1440,64 L0,64 Z" className="fill-[#1B365D]" /></svg></div>
    </>
  );
}
