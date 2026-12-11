// Campo de imagen (subida directa a R2 en WebP) según el módulo del CMS: enseñanzas, prédicas, recursos y actividades.
// Consume: R2ImageField.tsx y cms/schemas (CMSModule). Usado por: module-page.tsx (crear y editar).

import { R2ImageField } from "@/components/admin/R2ImageField";
import type { CMSModule } from "@/features/cms/schemas";

const COVER_BY_MODULE: Partial<Record<CMSModule, { label: string; section: "contenido" | "actividades" | "predicas" | "recursos" }>> = {
  content: { label: "Imagen de portada", section: "contenido" },
  sermons: { label: "Miniatura de la prédica", section: "predicas" },
  resources: { label: "Portada del recurso", section: "recursos" },
  events: { label: "Imagen de la actividad", section: "actividades" },
};

export function ModuleCoverField({ module, defaultValue }: { module: CMSModule; defaultValue?: string | null }) {
  const config = COVER_BY_MODULE[module];
  if (!config) return null;
  return (
    <div className="md:col-span-2">
      <R2ImageField
        name="coverUrl"
        label={config.label}
        section={config.section}
        defaultValue={defaultValue}
        help="Se convierte a WebP (máx. 1600 px) y se guarda en R2. Si no subes una, se usa la imagen general de la sección."
      />
    </div>
  );
}
