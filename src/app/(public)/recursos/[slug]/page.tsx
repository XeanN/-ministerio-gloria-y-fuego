import { notFound } from "next/navigation";
import { Compass } from "lucide-react";
import { ContentDetail } from "@/components/content/content-detail";
import { getResource } from "@/lib/content/public-data";
import { extractScriptureHint } from "@/lib/content/study-helpers";

export const dynamic = "force-dynamic";

function inferAudience(title: string, description: string | null) {
  const haystack = `${title} ${description ?? ""}`.toLowerCase();
  if (haystack.includes("niñ") || haystack.includes("escuela")) return "Niños · Escuela dominical y hogar";
  if (haystack.includes("joven") || haystack.includes("jóven") || haystack.includes("adolesc")) {
    return "Jóvenes · Células y grupos";
  }
  if (haystack.includes("oraci") || haystack.includes("ayuno") || haystack.includes("interces")) {
    return "Guía de Oración · Intercesión";
  }
  return "Familias · Toda la iglesia";
}

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getResource(slug);
  if (!item) notFound();

  const audienceTag = inferAudience(item.title, item.description);
  const scripture = extractScriptureHint(`${item.title} ${item.description ?? ""}`);

  return (
    <ContentDetail
      title={item.title}
      coverUrl={item.coverUrl}
      description={item.description}
      metaBadge={`${audienceTag} · ${item.fileType.toUpperCase()}`}
      actionHref={item.fileUrl}
      actionLabel="Abrir o descargar recurso"
      backHref="/recursos"
      backLabel="Recursos"
      showBibleLink
    >
      <section className="mt-8 rounded-3xl border border-[#4A6B5D]/15 bg-[#EEF3F0] p-6 sm:p-8">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">
          <Compass className="size-4 text-[#C88A36]" aria-hidden />
          Guía breve de aplicación
        </p>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            `Descarga o abre el archivo (${item.fileType.toUpperCase()}) para leerlo con calma en casa o en grupo.`,
            scripture
              ? `Acompaña la lectura abriendo ${scripture} en nuestra Biblia RVR1960.`
              : "Consulta los pasajes citados en nuestra Biblia RVR1960 para profundizar.",
            "Compártelo gratuitamente con tu familia, célula o amigos.",
          ].map((step, idx) => (
            <li key={step} className="rounded-2xl bg-[#FAF8F5] p-4 text-sm leading-6 text-[#1F2421]">
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#1B365D] text-xs font-bold text-[#FAF8F5]">
                {idx + 1}
              </span>
              <p className="mt-2">{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </ContentDetail>
  );
}
