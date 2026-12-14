// Enlaces de redes sociales para la web pública: lo guardado en /admin/redes-sociales; si una red nunca se guardó,
// se usa el perfil de site.ts (YouTube: el canal público de /admin/configuracion, si existe). Un campo guardado vacío oculta esa red.
// No usa los enlaces de transmisión en vivo. Consume: db (siteSettings), site.ts, admin-social/networks.
// Usado por: SocialLinks.tsx, /predicas, /actividades y app/admin/(panel)/redes-sociales/page.tsx.

import { cache } from "react";
import { inArray } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";
import { siteConfig } from "@/lib/site";
import { normalizeSocialUrl, SOCIAL_KEYS, SOCIAL_NETWORKS, type SocialKey, type SocialValues } from "@/features/admin-social/networks";

const LEGACY_YOUTUBE_KEY = "youtubeChannelUrl";

export type SocialLink = { key: SocialKey; label: string; href: string };

/** Valores efectivos de cada red (guardado → o respaldo si nunca se guardó). */
export const getSocialValues = cache(async (): Promise<SocialValues> => {
  const values: SocialValues = {
    socialFacebookUrl: siteConfig.facebookUrl ?? "",
    instagramUrl: siteConfig.instagramUrl ?? "",
    tiktokUrl: siteConfig.tiktokUrl ?? "",
    socialYoutubeUrl: "",
  };
  if (!isDatabaseConfigured()) return values;
  try {
    const rows = await getDb().select().from(siteSettings).where(inArray(siteSettings.key, [...SOCIAL_KEYS, LEGACY_YOUTUBE_KEY]));
    const youtube = SOCIAL_NETWORKS.find((n) => n.key === "socialYoutubeUrl");
    const legacy = rows.find((row) => row.key === LEGACY_YOUTUBE_KEY);
    if (youtube && typeof legacy?.value === "string") values.socialYoutubeUrl = normalizeSocialUrl(youtube, legacy.value) ?? "";
    for (const row of rows) {
      const network = SOCIAL_NETWORKS.find((n) => n.key === row.key);
      if (!network || typeof row.value !== "string") continue;
      values[network.key] = normalizeSocialUrl(network, row.value) ?? "";
    }
  } catch (error) {
    console.error("[getSocialValues]", error);
  }
  return values;
});

/** Solo las redes con enlace activo, en el orden del catálogo. */
export async function getSocialLinks(): Promise<SocialLink[]> {
  const values = await getSocialValues();
  return SOCIAL_NETWORKS.filter((n) => values[n.key]).map((n) => ({ key: n.key, label: n.label, href: values[n.key] }));
}

/** Perfil público de una red (o null si está oculta). */
export async function getSocialHref(key: SocialKey): Promise<string | null> {
  return (await getSocialValues())[key] || null;
}
