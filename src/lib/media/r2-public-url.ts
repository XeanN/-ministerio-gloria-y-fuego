// URL pública de un objeto de R2 a partir de NEXT_PUBLIC_R2_PUBLIC_URL (o R2_PUBLIC_URL), sin barras duplicadas.
// Sin dependencias. Usado por: api/admin/upload/route.ts, admin-settings/settings-schema.ts y content/section-images.ts.

export function r2PublicBase(): string | null {
  const raw = process.env.NEXT_PUBLIC_R2_PUBLIC_URL || process.env.R2_PUBLIC_URL || "";
  const base = raw.trim().replace(/\/+$/, "");
  return /^https:\/\//.test(base) ? base : null;
}

export function r2PublicUrl(key: string): string | null {
  const base = r2PublicBase();
  return base ? `${base}/${key.replace(/^\/+/, "")}` : null;
}

/** true si la URL pertenece al bucket público de R2 del ministerio. */
export function isR2PublicUrl(url: string): boolean {
  const base = r2PublicBase();
  return Boolean(base && url.startsWith(`${base}/`));
}

/** Las imágenes de R2 ya llegan optimizadas en WebP: next/image no necesita reprocesarlas. */
export function isRemoteImage(src: string): boolean {
  return /^https?:\/\//.test(src);
}
