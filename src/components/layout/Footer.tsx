import Link from "next/link";
import { ArrowUpRight, Calendar, Heart, MapPin, Phone } from "lucide-react";
import { getPublicSchedule } from "@/lib/content/settings";
import { siteConfig, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";

const footerGroups = [
  {
    title: "Contenido",
    links: [
      { href: "/", label: "Inicio" },
      { href: "/nosotros", label: "Nosotros" },
      { href: "/en-vivo", label: "En Vivo" },
      { href: "/predicas", label: "Prédicas" },
      { href: "/ensenanzas", label: "Enseñanzas" },
    ],
  },
  {
    title: "Recursos y Comunidad",
    links: [
      { href: "/biblia", label: "Biblia RVR1960" },
      { href: "/juegos", label: "Juegos Bíblicos" },
      { href: "/recursos", label: "Materiales" },
      { href: "/comunidad", label: "Comunidad" },
      { href: "/actividades", label: "Actividades" },
      { href: "/colabora", label: "Colabora" },
    ],
  },
] as const;

export async function Footer() {
  const [mainSchedule] = await getPublicSchedule();
  const year = new Date().getFullYear();
  const waHref = whatsappLink("Hola, me gustaría recibir más información sobre el Ministerio Gloria y Fuego.");

  return (
    <footer className="relative overflow-hidden bg-[#1B365D] text-[#FAF8F5]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_12%,rgba(200,138,54,0.16),transparent_44%),radial-gradient(ellipse_at_10%_90%,rgba(74,107,93,0.22),transparent_48%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr_1fr_1.1fr]">
          <div className="space-y-5">
            <Logo tone="light" />
            <p className="max-w-sm text-sm leading-7 text-[#FAF8F5]/80">
              Casa de oración en {siteConfig.city}. La oración es gratuita, la colaboración es voluntaria y la comunidad es para todos.
            </p>
            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#FAF8F5]/12 bg-[#FAF8F5]/8 px-4 py-2.5 text-xs text-[#FAF8F5]/90 backdrop-blur-md">
              <Calendar className="size-4 shrink-0 text-[#C88A36]" aria-hidden />
              <span>
                {mainSchedule?.day}: {mainSchedule?.time}
              </span>
            </div>
            <div>
              <Link
                href="/peticiones"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#C88A36] px-5 text-sm font-semibold text-[#FAF8F5] shadow-[0_10px_28px_-10px_rgba(200,138,54,0.55)] transition hover:bg-[#B07628]"
              >
                <Heart className="size-4" aria-hidden />
                Enviar petición de oración
              </Link>
            </div>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-[#C88A36] uppercase">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {group.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-8 items-center text-[#FAF8F5]/75 transition hover:text-[#FAF8F5]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="space-y-5">
            <div>
              <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-[#C88A36] uppercase">
                Visítanos y conecta
              </h2>
              {siteConfig.address && (
                <a
                  href={siteConfig.mapsUrl ?? "#"}
                  target={siteConfig.mapsUrl ? "_blank" : undefined}
                  rel={siteConfig.mapsUrl ? "noopener noreferrer" : undefined}
                  className="mt-4 flex items-start gap-2.5 text-sm leading-6 text-[#FAF8F5]/80 transition hover:text-[#FAF8F5]"
                >
                  <MapPin className="mt-1 size-4 shrink-0 text-[#C88A36]" aria-hidden />
                  <span>{siteConfig.address}</span>
                </a>
              )}
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full border border-[#FAF8F5]/15 bg-[#FAF8F5]/8 px-4 text-xs font-medium text-[#FAF8F5] transition hover:border-[#C88A36]/50 hover:bg-[#FAF8F5]/14"
                >
                  <Phone className="size-3.5 text-[#C88A36]" aria-hidden />
                  Escríbenos por WhatsApp
                </a>
              )}
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#FAF8F5]/60 uppercase">Redes oficiales</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {[
                  { label: "Facebook", href: siteConfig.facebookUrl },
                  { label: "Instagram", href: siteConfig.instagramUrl },
                  { label: "TikTok", href: siteConfig.tiktokUrl },
                ].map(
                  (social) =>
                    social.href && (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-1 rounded-full border border-[#FAF8F5]/15 bg-[#FAF8F5]/6 px-3.5 text-xs font-medium text-[#FAF8F5]/85 transition hover:border-[#C88A36]/60 hover:bg-[#C88A36]/20 hover:text-[#FAF8F5]"
                        >
                          {social.label}
                          <ArrowUpRight className="size-3.5 text-[#C88A36]" aria-hidden />
                        </a>
                      </li>
                    ),
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#FAF8F5]/12 pt-6 text-xs text-[#FAF8F5]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.name}. Todos los derechos reservados.</p>
          <p>Rímac, Lima, Perú · Casa de oración y comunidad</p>
        </div>
      </div>
    </footer>
  );
}
