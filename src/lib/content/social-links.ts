// Enlaces de redes sociales para la web pública: lo guardado en /admin/redes-sociales; si una red nunca se guardó,
// se usa el dato de site.ts. Un campo guardado vacío oculta esa red. Consume: db (siteSettings), site.ts, admin-social/networks.
// Usado por: components/layout/SocialLinks.tsx y app/admin/(panel)/redes-sociales/page.tsx.

import { cache } from "react";
import { inArray } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";
import { siteConfig } from "@/lib/site";
import { normalizeSocialUrl, SOCIAL_KEYS, SOCIAL_NETWORKS, type SocialKey, type SocialValues } from "@/features/admin-social/networks";

const FALLBACK: SocialValues = {
  facebookUrl: siteConfig.facebookUrl ?? "",
  instagramUrl: siteConfig.instagramUrl ?? "",
  tiktokUrl: siteConfig.tiktokUrl ?? "",
  youtubeChannelUrl: "",
};

export type SocialLink = { key: SocialKey; label: string; href: string };

/** Valores efectivos de cada red (guardado → o respaldo de site.ts si nunca se guardó). */
export const getSocialValues = cache(async (): Promise<SocialValues> => {
  const values: SocialValues = { ...FALLBACK };
  if (!isDatabaseConfigured()) return values;
  try {
    const rows = await getDb().select().from(siteSettings).where(inArray(siteSettings.key, SOCIAL_KEYS));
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
