// Endpoint protegido de subida de imágenes del panel a Cloudflare R2 (binding env.R2), ya convertidas a WebP en el cliente.
// Consume: @opennextjs/cloudflare (getCloudflareContext), permissions, db (media), r2-public-url e image-signature.
// Usado por: components/admin/R2ImageField.tsx.

import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getCurrentAdmin, permissionMatrix, type Permission } from "@/lib/auth/permissions";
import { getDb } from "@/lib/db";
import { media } from "@/lib/db/schema";
import { r2PublicUrl } from "@/lib/media/r2-public-url";
import { isUploadImageType, matchesImageSignature, UPLOAD_IMAGE_TYPES } from "@/lib/media/image-signature";

export const dynamic = "force-dynamic";

const MAX_BYTES = 5 * 1024 * 1024;

/** Carpeta del bucket por sección del panel y permiso necesario para subir en ella. */
const SECTION_PERMISSION: Record<string, Permission> = {
  contenido: "content:manage",
  actividades: "content:manage",
  predicas: "sermons:manage",
  recursos: "resources:manage",
  configuracion: "settings:manage",
  imagenes: "settings:manage",
};

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

export async function POST(request: Request) {
  const actor = await getCurrentAdmin();
  if (!actor) return fail("Inicia sesión para continuar.", 401);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("Solicitud inválida.", 400);
  }

  const section = String(form.get("section") ?? "");
  const permission = SECTION_PERMISSION[section];
  if (!permission) return fail("Sección no válida.", 400);
  if (!permissionMatrix[actor.role].includes(permission)) return fail("No tienes permiso para subir imágenes aquí.", 403);

  const file = form.get("file");
  if (!(file instanceof File)) return fail("Selecciona una imagen.", 400);
  if (!isUploadImageType(file.type)) return fail("Formato no permitido. Usa WebP, JPG, PNG o GIF.", 415);
  if (file.size <= 0 || file.size > MAX_BYTES) return fail("La imagen debe pesar menos de 5 MB.", 413);

  const body = new Uint8Array(await file.arrayBuffer());
  if (!matchesImageSignature(body, file.type)) return fail("El archivo no es una imagen válida.", 415);

  const now = new Date();
  const month = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const key = `${section}/${month}/${crypto.randomUUID()}.${UPLOAD_IMAGE_TYPES[file.type]}`;
  const url = r2PublicUrl(key);
  if (!url) return fail("Falta configurar NEXT_PUBLIC_R2_PUBLIC_URL (URL pública del bucket).", 503);

  try {
    const { env } = await getCloudflareContext({ async: true });
    if (!env.R2) return fail("El bucket R2 no está vinculado al Worker.", 503);
    await env.R2.put(key, body, { httpMetadata: { contentType: file.type, cacheControl: "public, max-age=31536000, immutable" } });
  } catch (error) {
    console.error("[upload] R2", error);
    return fail("No se pudo guardar la imagen en R2.", 502);
  }

  try {
    await getDb().insert(media).values({
      id: crypto.randomUUID(), key, url, filename: file.name.slice(0, 200), contentType: file.type, size: file.size, createdBy: actor.user.id,
    });
  } catch (error) {
    // La imagen ya está en R2: no se bloquea al usuario si falla el registro en la biblioteca.
    console.error("[upload] media", error);
  }

  return NextResponse.json({ url });
}
