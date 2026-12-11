"use client";
// Catálogo de recursos con filtros por categoría, grid de tarjetas y modal de vista previa.
// Consume: resources-data.ts, ResourcePreviewModal. Recibe items de DB vía prop.

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Eye, Heart, Users } from "lucide-react";
import {
  BADGE_STYLES,
  CURATED_CATALOG,
  RESOURCE_CATEGORIES,
  getAudienceTag,
  inferCategory,
  type CatalogCard,
  type PublishedResourceItem,
  type ResourceCategory,
} from "./resources-data";
import { ResourcePreviewModal } from "./ResourcePreviewModal";
import { isRemoteImage } from "@/lib/media/r2-public-url";

/** Imágenes editables desde /admin/configuracion: portada general y destacados por id. */
export type ResourceImages = { fallback: string; curated: Record<string, string> };

export function ResourcesCatalog({ publishedItems, images }: { publishedItems: PublishedResourceItem[]; images: ResourceImages }) {
  const [selectedCategory, setSelectedCategory] = useState<"Todos" | ResourceCategory>("Todos");
  const [previewItem, setPreviewItem] = useState<CatalogCard | null>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setPreviewItem(null);
    }
    if (previewItem) {
      document.addEventListener("keydown", onKeyDown);
      return () => document.removeEventListener("keydown", onKeyDown);
    }
  }, [previewItem]);

  const dbCards: CatalogCard[] = publishedItems.map((item) => {
    const category = inferCategory(item);
    return {
      id: item.id,
      title: item.title,
      category,
      audienceTag: getAudienceTag(category),
      format: item.fileType.toUpperCase(),
      summary:
        item.description ||
        "Material descargable preparado por el equipo del Ministerio Gloria y Fuego.",
      previewText:
        item.description ||
        "Recurso oficial publicado desde el panel del ministerio para su descarga y uso gratuito en grupos o en casa.",
      applicationGuide: [
        `Descarga o abre el material en formato ${item.fileType.toUpperCase()} antes de tu reunión o tiempo devocional.`,
        "Lee los pasajes citados directamente en /biblia para ampliar el contexto.",
        "Comparte el enlace con tu familia o grupo pequeño de oración.",
      ],
      href: `/recursos/${item.slug}`,
      bibleHref: "/biblia",
      bibleLabel: "Abrir Biblia RVR1960",
      coverImage: item.coverUrl || images.fallback,
    };
  });

  const curatedCards = CURATED_CATALOG.map((card) => ({ ...card, coverImage: images.curated[card.id] ?? card.coverImage }));
  const allCards = [...dbCards, ...curatedCards];
  const visibleCards =
    selectedCategory === "Todos"
      ? allCards
      : allCards.filter((card) => card.category === selectedCategory);

  return (
    <div>
      {/* Filtros interactivos */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Filtrar recursos por categoría" className="flex flex-wrap gap-2.5">
          {RESOURCE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === "Todos"
                ? allCards.length
                : allCards.filter((item) => item.category === category).length;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-semibold transition duration-200 ${
                  active
                    ? "bg-[#1B365D] text-[#FAF8F5] shadow-[0_10px_30px_-12px_rgba(27,54,93,0.45)]"
                    : "border border-[#1B365D]/12 bg-[#FAF8F5] text-[#525B56] hover:bg-[#EEF3F0] hover:text-[#1B365D]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    active ? "bg-[#FAF8F5]/20 text-[#FAF8F5]" : "bg-[#F2EFE9] text-[#525B56]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-sm text-[#525B56]">
          Mostrando <strong className="font-semibold text-[#1F2421]">{visibleCards.length}</strong>{" "}
          recursos
        </p>
      </div>

      {/* Grid de tarjetas */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCards.map((card) => (
          <article
            key={card.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#F2EFE9]">
              <Image
                src={card.coverImage}
                unoptimized={isRemoteImage(card.coverImage)}
                alt={card.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/70 via-[#1B365D]/10 to-transparent"
              />
              <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#FAF8F5]/40 bg-[#FAF8F5]/90 px-3 py-1 text-[11px] font-semibold text-[#1B365D] backdrop-blur-md">
                  {card.format}
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewItem(card)}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#FAF8F5]/40 bg-[#1B365D]/75 px-3.5 text-xs font-semibold text-[#FAF8F5] backdrop-blur-md transition hover:bg-[#C88A36]"
                >
                  <Eye className="size-3.5" aria-hidden />
                  Vista previa
                </button>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${BADGE_STYLES[card.category]}`}
                  >
                    {card.category}
                  </span>
                  <span className="text-[11px] font-medium text-[#525B56]">{card.audienceTag}</span>
                </div>
                <h3 className="mt-3.5 font-serif text-xl font-semibold text-[#1F2421] transition-colors group-hover:text-[#1B365D]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#525B56]">{card.summary}</p>

                <div className="mt-4 rounded-2xl border border-[#1B365D]/8 bg-[#F2EFE9]/80 p-3.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#4A6B5D] uppercase">
                    <Compass className="size-3.5 text-[#C88A36]" aria-hidden />
                    Guía breve de uso
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#1F2421]">{card.applicationGuide[0]}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#1B365D]/8 pt-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(card)}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#525B56] transition hover:text-[#1B365D]"
                  >
                    <Eye className="size-4" aria-hidden />
                    Guía
                  </button>
                  <Link
                    href={card.bibleHref}
                    className="inline-flex min-h-10 items-center gap-1 text-xs font-semibold text-[#4A6B5D] hover:underline"
                  >
                    <BookOpen className="size-3.5" aria-hidden />
                    Biblia
                  </Link>
                </div>
                <Link
                  href={card.href}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#EEF3F0] px-4 text-sm font-semibold text-[#385448] transition hover:bg-[#4A6B5D] hover:text-[#FAF8F5]"
                >
                  Abrir
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Modal de vista previa */}
      {previewItem && (
        <ResourcePreviewModal item={previewItem} onClose={() => setPreviewItem(null)} />
      )}

      {/* Nota final de acceso gratuito */}
      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#4A6B5D]/15 bg-[#EEF3F0] p-6 sm:flex-row sm:items-center">
        <p className="flex items-center gap-3 text-sm leading-6 text-[#1F2421]">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#4A6B5D]">
            <Heart className="size-5 text-[#C88A36]" aria-hidden />
          </span>
          Todos nuestros materiales, guías y la lectura bíblica son gratuitos para bendecir a tu
          hogar y congregación.
        </p>
        <Link
          href="/juegos"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#1B365D] px-5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
        >
          <Users className="size-4" aria-hidden />
          Ir a Juegos Bíblicos
        </Link>
      </div>
    </div>
  );
}
