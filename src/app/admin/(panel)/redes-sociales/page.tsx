// Página del panel: enlaces de redes sociales del ministerio (Facebook, Instagram, TikTok, YouTube) que se muestran como íconos en la web.
// Consume: permissions, lib/content/social-links.ts, features/admin-social/SocialLinksForm.tsx.

import { requirePermission } from "@/lib/auth/permissions";
import { getSocialValues } from "@/lib/content/social-links";
import { SocialLinksForm } from "@/features/admin-social/SocialLinksForm";

export const dynamic = "force-dynamic";

export default async function SocialAdminPage() {
  await requirePermission("settings:manage");
  const values = await getSocialValues();
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <p className="text-sm font-medium text-calm">Administración</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-night">Redes sociales</h1>
        <p className="mt-2 text-muted-foreground">
          Las redes con enlace aparecen como íconos en el pie de página y en Contacto. Deja un campo vacío para ocultar esa red. Ingresa solo cuentas oficiales del ministerio.
        </p>
      </div>
      <SocialLinksForm values={values} />
    </div>
  );
}
