// Página del panel «Media»: imágenes generales de las secciones públicas (Inicio, Nosotros, Comunidad, En vivo, Prédicas, Recursos).
// El QR de Yape / Plin sigue en /admin/configuracion. Consume: permissions, lib/content/section-images.ts y features/admin-media/MediaForm.tsx.

import { requirePermission } from "@/lib/auth/permissions";
import { getStoredSectionImages } from "@/lib/content/section-images";
import { MediaForm } from "@/features/admin-media/MediaForm";

export const dynamic = "force-dynamic";

export default async function MediaAdminPage() {
  await requirePermission("settings:manage");
  const stored = await getStoredSectionImages();
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <p className="text-sm font-medium text-calm">Administración</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-night">Media</h1>
        <p className="mt-2 text-muted-foreground">
          Imágenes de las secciones públicas del sitio, organizadas por página. Las fotos de cada enseñanza, prédica, recurso o actividad se cambian dentro de su propio módulo.
        </p>
      </div>
      <MediaForm stored={stored} />
    </div>
  );
}
