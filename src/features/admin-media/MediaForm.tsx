"use client";
// Formulario de /admin/imagenes (Media): todas las imágenes generales del sitio agrupadas por página, con un solo botón de guardar.
// Consume: actions.ts (saveMediaImagesAction), admin-settings/SectionImagesFields e image-slots. Usado por: app/admin/(panel)/imagenes/page.tsx.

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { SectionImagesFields } from "@/features/admin-settings/SectionImagesFields";
import { MEDIA_SLOT_KEYS, type SectionImages } from "@/features/admin-settings/image-slots";
import { saveMediaImagesAction } from "./actions";

export function MediaForm({ stored }: { stored: Partial<SectionImages> }) {
  const [state, formAction, isPending] = useActionState(saveMediaImagesAction, null);
  return (
    <form action={formAction} className="space-y-6">
      <SectionImagesFields
        slots={MEDIA_SLOT_KEYS}
        stored={stored}
        section="imagenes"
        title="Imágenes del sitio"
        description="Sube fotos desde tu dispositivo: se convierten a WebP y se guardan en R2. Si quitas una, vuelve la imagen actual del sitio."
      />
      <div className="sticky bottom-4 z-10 flex flex-wrap items-center gap-3 rounded-2xl border border-[#1B365D]/10 bg-[#FAF8F5]/95 p-3 shadow-warm backdrop-blur">
        <Button type="submit" disabled={isPending}>{isPending ? "Guardando…" : "Guardar imágenes"}</Button>
        {state && !state.ok && <p role="alert" className="text-sm font-medium text-red-700">{state.error}</p>}
      </div>
    </form>
  );
}
