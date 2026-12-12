// Bloque de imágenes editables: un R2ImageField por slot recibido, agrupado por página.
// Consume: image-slots.ts y components/admin/R2ImageField.tsx. Usado por: SettingsForm.tsx (QR de Colabora) y admin-media/MediaForm.tsx.

"use client";

import { R2ImageField } from "@/components/admin/R2ImageField";
import { IMAGE_SLOTS, imageSettingKey, type ImageSlot, type SectionImages } from "./image-slots";

type Props = {
  slots: ImageSlot[];
  stored: Partial<SectionImages>;
  title: string;
  description: string;
  section: "configuracion" | "imagenes";
};

export function SectionImagesFields({ slots, stored, title, description, section }: Props) {
  const pages = [...new Set(slots.map((slot) => IMAGE_SLOTS[slot].page))];

  return (
    <fieldset className="rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-5 shadow-warm sm:p-6">
      <legend className="px-1 font-serif text-lg font-semibold text-[#1F2421]">{title}</legend>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <div className="mt-4 space-y-6">
        {pages.map((page) => (
          <div key={page}>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">{page}</p>
            <div className="mt-3 grid gap-5 lg:grid-cols-2">
              {slots.filter((slot) => IMAGE_SLOTS[slot].page === page).map((slot) => (
                <R2ImageField
                  key={slot}
                  name={imageSettingKey(slot)}
                  label={IMAGE_SLOTS[slot].label}
                  section={section}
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
