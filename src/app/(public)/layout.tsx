import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

// El Footer lee el horario de /admin/configuracion en cada visita (sin caché ISR en Cloudflare).
export const dynamic = "force-dynamic";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-[#1B365D] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FAF8F5] focus:shadow-[0_10px_30px_-10px_rgba(27,54,93,0.4)]"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">{children}</main>
      <Footer />
    </>
  );
}
