"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Download, Eye, Heart, Sparkles, Users, X } from "lucide-react";

export type ResourceCategory = "Niños" | "Jóvenes" | "Familias" | "Guías de Oración";

export type PublishedResourceItem = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  fileUrl: string;
  fileType: string;
};

type CatalogCard = {
  id: string;
  title: string;
  category: ResourceCategory;
  format: string;
  summary: string;
  previewText: string;
  previewHighlights: string[];
  href: string;
  external?: boolean;
  coverImage: string;
  accentTone: "marine" | "sage" | "amber";
};

const categories: readonly ("Todos" | ResourceCategory)[] = [
  "Todos",
  "Niños",
  "Jóvenes",
  "Familias",
  "Guías de Oración",
];

const curatedCatalog: readonly CatalogCard[] = [
  {
    id: "biblia-rvr1960",
    title: "Biblia Reina-Valera 1960 en línea",
    category: "Familias",
    format: "Lector bíblico",
    summary: "Lee capítulo por capítulo o busca pasajes por palabra clave en un lector sereno y sin distracciones.",
    previewText:
      "Accede al texto completo libro por libro desde cualquier celular o computadora, pensado para lectura devocional personal o en la mesa familiar.",
    previewHighlights: [
      "Navegación clara por libro y capítulo",
      "Buscador rápido por referencia (ej. Salmo 23, Juan 3:16)",
      "Tipografía Lora amplia para lectura cómoda",
    ],
    href: "/biblia",
    coverImage: "/images/reunion-gloria-y-fuego.jpeg",
    accentTone: "marine",
  },
  {
    id: "ruleta-fe-ninos",
    title: "Ruleta de la Fe para Niños y Familias",
    category: "Niños",
    format: "Juego interactivo",
    summary: "Gira la ruleta y responde preguntas y retos bíblicos dinámicos ideales para la escuela dominical o en casa.",
    previewText:
      "Un recurso vivo al estilo Más Impulso Play para conversar sobre historias bíblicas, memorizar versículos y orar juntos jugando.",
    previewHighlights: [
      "8 categorías entre preguntas bíblicas y retos familiares",
      "Modo especial para clases de niños y reuniones en casa",
      "Contador de puntos amistoso para disfrutar en grupo",
    ],
    href: "/juegos#ruleta",
    coverImage: "/images/WhatsApp Image 2026-11-22 at 3.10.54 PM (1).jpeg",
    accentTone: "amber",
  },
  {
    id: "trivia-jovenes",
    title: "Trivia Bíblica por Niveles",
    category: "Jóvenes",
    format: "Desafío bíblico",
    summary: "Pon a prueba cuánto conoces de las Escrituras a través de 3 niveles progresivos con versículos de respaldo.",
    previewText:
      "Diseñada para grupos de jóvenes y adolescentes: cada pregunta incluye retroalimentación inmediata y el pasaje bíblico exacto para seguir aprendiendo.",
    previewHighlights: [
      "3 niveles: Semilla, Discípulo y Sabiduría",
      "Racha de aciertos y puntaje en tiempo real",
      "Versículo de respuesta verificado en cada pregunta",
    ],
    href: "/juegos#trivia",
    coverImage: "/images/WhatsApp Image 2026-11-22 at 3.10.52 PM.jpeg",
    accentTone: "marine",
  },
  {
    id: "guia-peticion-oracion",
    title: "Guía práctica para presentar tu petición",
    category: "Guías de Oración",
    format: "Acompañamiento",
    summary: "Cómo compartir un motivo de oración, versículos de consuelo y acompañamiento confidencial por nuestro equipo.",
    previewText:
      "Si atraviesas un momento difícil o quieres agradecer a Dios, puedes enviar tu petición de forma gratuita y privada para que intercedamos contigo.",
    previewHighlights: [
      "Atención confidencial y sin costo",
      "Envío directo a nuestro equipo de intercesión",
      "Promesas bíblicas para tiempos de prueba y gratitud",
    ],
    href: "/peticiones",
    coverImage: "/images/WhatsApp Image 2026-11-22 at 3.10.54 PM.jpeg",
    accentTone: "sage",
  },
  {
    id: "devocionales-jovenes",
    title: "Enseñanzas y devocionales bíblicos",
    category: "Jóvenes",
    format: "Lectura semanal",
    summary: "Artículos y reflexiones prácticas para fortalecer tu vida espiritual durante toda la semana.",
    previewText:
      "Reflexiones preparadas por el equipo del ministerio sobre oración, propósito, identidad en Cristo y vida cotidiana.",
    previewHighlights: [
      "Lecturas breves aplicables a la vida diaria",
      "Referencias bíblicas claras para estudiar en grupo",
      "Disponible en cualquier dispositivo",
    ],
    href: "/ensenanzas",
    coverImage: "/images/WhatsApp Image 2026-11-22 at 3.10.53 PM.jpeg",
    accentTone: "sage",
  },
  {
    id: "culto-en-familia",
    title: "Reuniones dominicales y transmisiones",
    category: "Familias",
    format: "Video y presencial",
    summary: "Revive nuestras prédicas dominicales o únete en vivo cada domingo de 9:00 a. m. a 1:00 p. m.",
    previewText:
      "Ideal para familias que desean repasar la enseñanza del domingo en casa o conectarse desde cualquier ciudad.",
    previewHighlights: [
      "Transmisión en vivo los domingos 9:00 a. m. – 1:00 p. m.",
      "Archivo de prédicas para volver a escuchar",
      "Encuentros presenciales en Av. Samuel Alcázar 348, Rímac",
    ],
    href: "/predicas",
    coverImage: "/images/comunidad-gloria-y-fuego.jpeg",
    accentTone: "amber",
  },
];

function inferCategory(item: PublishedResourceItem): ResourceCategory {
  const haystack = `${item.title} ${item.description ?? ""}`.toLowerCase();
  if (haystack.includes("niñ") || haystack.includes("escuela")) return "Niños";
  if (haystack.includes("joven") || haystack.includes("jóven") || haystack.includes("adolesc")) return "Jóvenes";
  if (haystack.includes("oraci") || haystack.includes("ayuno") || haystack.includes("interces")) return "Guías de Oración";
  return "Familias";
}

const badgeStyles: Record<ResourceCategory, string> = {
  Niños: "bg-[#C88A36]/15 text-[#8A5A19]",
  Jóvenes: "bg-[#1B365D]/12 text-[#1B365D]",
  Familias: "bg-[#4A6B5D]/15 text-[#385448]",
  "Guías de Oración": "bg-[#EEF3F0] text-[#385448] border border-[#4A6B5D]/20",
};

export function ResourcesCatalog({ publishedItems }: { publishedItems: PublishedResourceItem[] }) {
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

  const dbCards: CatalogCard[] = publishedItems.map((item) => ({
    id: item.id,
    title: item.title,
    category: inferCategory(item),
    format: item.fileType.toUpperCase(),
    summary: item.description || "Material descargable preparado por el equipo del Ministerio Gloria y Fuego.",
    previewText:
      item.description ||
      "Recurso oficial publicado desde el panel del ministerio para su descarga y uso gratuito en grupos o en casa.",
    previewHighlights: [
      `Formato disponible: ${item.fileType.toUpperCase()}`,
      "Material gratuito revisado por el ministerio",
      "Apto para compartir en familia o célula",
    ],
    href: `/recursos/${item.slug}`,
    coverImage: "/images/reunion-gloria-y-fuego.jpeg",
    accentTone: "sage",
  }));

  const allCards = [...dbCards, ...curatedCatalog];
  const visibleCards =
    selectedCategory === "Todos" ? allCards : allCards.filter((card) => card.category === selectedCategory);

  return (
    <div>
      {/* Filtros interactivos */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Filtrar recursos por categoría" className="flex flex-wrap gap-2.5">
          {categories.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === "Todos" ? allCards.length : allCards.filter((item) => item.category === category).length;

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
          Mostrando <strong className="font-semibold text-[#1F2421]">{visibleCards.length}</strong> recursos
        </p>
      </div>

      {/* Grid orgánico de tarjetas con portada y vista previa */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCards.map((card) => (
          <article
            key={card.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#F2EFE9]">
              <Image
                src={card.coverImage}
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
                  className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#FAF8F5]/40 bg-[#1B365D]/75 px-3 text-xs font-semibold text-[#FAF8F5] backdrop-blur-md transition hover:bg-[#C88A36]"
                >
                  <Eye className="size-3.5" aria-hidden />
                  Vista previa
                </button>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeStyles[card.category]}`}>
                  {card.category}
                </span>
                <h3 className="mt-3.5 font-serif text-xl font-semibold text-[#1F2421] transition-colors group-hover:text-[#1B365D]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#525B56]">{card.summary}</p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#1B365D]/8 pt-4">
                <button
                  type="button"
                  onClick={() => setPreviewItem(card)}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#525B56] transition hover:text-[#1B365D]"
                >
                  <Eye className="size-4" aria-hidden />
                  Detalles
                </button>
                <Link
                  href={card.href}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#EEF3F0] px-4 text-sm font-semibold text-[#385448] transition hover:bg-[#4A6B5D] hover:text-[#FAF8F5]"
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
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B365D]/55 p-4 backdrop-blur-sm"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#FAF8F5]/50 bg-[#FAF8F5] shadow-[0_25px_60px_-15px_rgba(27,54,93,0.38)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/8] bg-[#1B365D]">
              <Image src={previewItem.coverImage} alt={previewItem.title} fill sizes="576px" className="object-cover" />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[#1B365D]/85 via-[#1B365D]/20 to-transparent"
              />
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Cerrar vista previa"
                className="absolute top-4 right-4 flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#1B365D] shadow-md transition hover:bg-[#FAF8F5]"
              >
                <X className="size-5" />
              </button>
              <div className="absolute right-6 bottom-4 left-6 flex items-center gap-2">
                <span className="rounded-full bg-[#C88A36] px-3 py-1 text-xs font-semibold text-[#FAF8F5]">
                  {previewItem.category}
                </span>
                <span className="rounded-full bg-[#FAF8F5]/20 px-3 py-1 text-xs font-medium text-[#FAF8F5] backdrop-blur-md">
                  {previewItem.format}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h3 id="preview-title" className="font-serif text-2xl font-semibold text-[#1F2421]">
                {previewItem.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#525B56]">{previewItem.previewText}</p>

              <ul className="mt-5 space-y-2.5 rounded-2xl bg-[#F2EFE9] p-4">
                {previewItem.previewHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-[#1F2421]">
                    <Sparkles className="mt-0.5 size-4 shrink-0 text-[#C88A36]" aria-hidden />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-[#1B365D]/15 px-5 text-sm font-semibold text-[#525B56] transition hover:bg-[#F2EFE9]"
                >
                  Cerrar
                </button>
                <Link
                  href={previewItem.href}
                  onClick={() => setPreviewItem(null)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
                >
                  {previewItem.format === "PDF" ? <Download className="size-4" aria-hidden /> : <BookOpen className="size-4" aria-hidden />}
                  Ir al recurso
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Nota final de acceso gratuito */}
      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#4A6B5D]/15 bg-[#EEF3F0] p-6 sm:flex-row sm:items-center">
        <p className="flex items-center gap-3 text-sm leading-6 text-[#1F2421]">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#4A6B5D]">
            <Heart className="size-5 text-[#C88A36]" aria-hidden />
          </span>
          Todos nuestros materiales, guías y la lectura bíblica son gratuitos para bendecir a tu hogar y congregación.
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
