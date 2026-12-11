// Tipos compartidos y helpers de presentación para el archivo de prédicas.
// Consumido por: SermonsArchive, SermonCard, SermonModal, SermonsHero.

import { siteConfig } from "@/lib/site";
import { buildWhatsAppShareUrl } from "@/lib/content/study-helpers";
import type { SpiritualTheme } from "@/lib/content/study-helpers";

export type SermonListItem = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  speaker: string | null;
  scripture: string | null;
  publishedAt: string | null;
  videoUrl: string;
  embedUrl: string | null;
  /** Miniatura subida a R2 desde /admin/predicas (null = imagen general de la sección). */
  coverUrl: string | null;
};

export type SermonTheme = "Todos" | SpiritualTheme;

export const SERMON_THEMES: readonly SermonTheme[] = [
  "Todos",
  "Oración",
  "Fe y Esperanza",
  "Familia",
  "Palabra Viva",
];

export function estimateSermonTag(sermon: SermonListItem): string {
  return sermon.scripture ? `Cita · ${sermon.scripture}` : "Mensaje dominical";
}

export function sermonShareUrl(sermon: SermonListItem): string {
  const detailUrl = new URL(`/predicas/${sermon.slug}`, siteConfig.url).toString();
  const refNote = sermon.scripture ? ` (${sermon.scripture})` : "";
  return buildWhatsAppShareUrl(
    `Te comparto esta prédica del Ministerio Gloria y Fuego: "${sermon.title}"${refNote} — ${detailUrl}`,
  );
}
