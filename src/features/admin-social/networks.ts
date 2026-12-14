// Catálogo de redes sociales del ministerio (claves propias de site_settings) y validación/normalización de sus enlaces.
// Son los perfiles públicos del ministerio: independientes de los enlaces de transmisión de /admin/configuracion.
// Sin dependencias (seguro para cliente y servidor). Usado por: actions.ts, SocialLinksForm.tsx y lib/content/social-links.ts.

export type SocialKey = "socialFacebookUrl" | "instagramUrl" | "tiktokUrl" | "socialYoutubeUrl";
export type SocialNetwork = { key: SocialKey; label: string; hosts: string[]; placeholder: string };

export const SOCIAL_NETWORKS: readonly SocialNetwork[] = [
  { key: "socialFacebookUrl", label: "Facebook", hosts: ["facebook.com"], placeholder: "https://www.facebook.com/profile.php?id=..." },
  { key: "instagramUrl", label: "Instagram", hosts: ["instagram.com"], placeholder: "https://www.instagram.com/..." },
  { key: "tiktokUrl", label: "TikTok", hosts: ["tiktok.com"], placeholder: "https://www.tiktok.com/@..." },
  { key: "socialYoutubeUrl", label: "YouTube", hosts: ["youtube.com", "youtu.be"], placeholder: "https://www.youtube.com/@..." },
];

export const SOCIAL_KEYS = SOCIAL_NETWORKS.map((n) => n.key);
export type SocialValues = Record<SocialKey, string>;

/**
 * Devuelve el enlace listo para guardar ("" si está vacío) o null si no es válido.
 * Acepta http:// o https:// y lo guarda siempre como https:// (las cuatro redes lo soportan).
 */
export function normalizeSocialUrl(network: SocialNetwork, raw: string): string | null {
  const value = raw.trim();
  if (!value) return "";
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    const host = url.hostname.toLowerCase();
    if (!network.hosts.some((h) => host === h || host.endsWith(`.${h}`))) return null;
    url.protocol = "https:";
    return url.toString().slice(0, 300);
  } catch {
    return null;
  }
}
