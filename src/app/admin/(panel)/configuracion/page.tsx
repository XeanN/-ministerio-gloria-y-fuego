// Página del panel: configuración centralizada (datos del ministerio, transmisión, horarios, cuentas y QR de /colabora). Las imágenes del sitio están en /admin/imagenes.
// Consume: permissions, lib/content/settings.ts, lib/content/section-images.ts y features/admin-settings/SettingsForm.tsx.

import { SettingsForm } from "@/features/admin-settings/SettingsForm";
import { requirePermission } from "@/lib/auth/permissions";
import { getFallbackSettings, getStoredSettings } from "@/lib/content/settings";
import { getStoredSectionImages } from "@/lib/content/section-images";

export const dynamic = "force-dynamic";

export default async function SettingsAdminPage() {
  await requirePermission("settings:manage");
  const [stored, images] = await Promise.all([getStoredSettings(), getStoredSectionImages()]);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-sm font-medium text-calm">Administración</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-night">Configuración</h1>
        <p className="mt-2 text-muted-foreground">
          Datos públicos confirmados del ministerio. Si dejas un campo vacío, la web usa el valor de respaldo de <code>site.ts</code> o lo muestra como pendiente. Ingresa solo cuentas oficiales del ministerio.
        </p>
      </div>
      <SettingsForm stored={stored} fallback={getFallbackSettings()} images={images} />
    </div>
  );
}
