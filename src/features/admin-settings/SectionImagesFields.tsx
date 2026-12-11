// Sección "Imágenes del sitio" de /admin/configuracion: un R2ImageField por cada imagen pública, agrupado por página.
// Consume: image-slots.ts y components/admin/R2ImageField.tsx. Usado por: SettingsForm.tsx.

"use client";

import { R2ImageField } from "@/components/admin/R2ImageField";
import { IMAGE_SLOT_KEYS, IMAGE_SLOTS, imageSettingKey, type SectionImages } from "./image-slots";

export function SectionImagesFields({ stored }: { stored: Partial<SectionImages> }) {
  const pages = [...new Set(IMAGE_SLOT_KEYS.map((slot) => IMAGE_SLOTS[slot].page))];

  return (
    <fieldset className="rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-5 shadow-warm sm:p-6">
      <legend className="px-1 font-serif text-lg font-semibold text-[#1F2421]">Imágenes del sitio</legend>
      <p className="mt-1 text-sm text-muted-foreground">
        Sube fotos desde tu dispositivo: se convierten a WebP y se guardan en R2. Si quitas una, vuelve la imagen actual del sitio.
      </p>
      <div className="mt-4 space-y-6">
        {pages.map((page) => (
          <div key={page}>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">{page}</p>
            <div className="mt-3 grid gap-5 lg:grid-cols-2">
              {IMAGE_SLOT_KEYS.filter((slot) => IMAGE_SLOTS[slot].page === page).map((slot) => (
                <R2ImageField
                  key={slot}
                  name={imageSettingKey(slot)}
                  label={IMAGE_SLOTS[slot].label}
                  section="configuracion"
                  defaultValue={stored[slot] ?? ""}
                  fallbackSrc={IMAGE_SLOTS[slot].fallback}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </fieldset>
  );
}
