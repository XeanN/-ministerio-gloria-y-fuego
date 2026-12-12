// Lee del formulario solo los slots de imagen indicados y valida que sean URLs del bucket R2 del ministerio.
// Así cada formulario (Configuración o Media) guarda únicamente sus propias claves «image:<slot>».
// Consume: image-slots.ts y r2-public-url. Usado por: admin-settings/actions.ts y admin-media/actions.ts.

import { IMAGE_SLOTS, imageSettingKey, type ImageSlot } from "./image-slots";
import { isR2PublicUrl } from "@/lib/media/r2-public-url";

export type ImageEntriesResult = { ok: true; entries: [string, string][] } | { ok: false; error: string };

export function collectImageEntries(formData: FormData, slots: ImageSlot[]): ImageEntriesResult {
  const entries: [string, string][] = [];
  for (const slot of slots) {
    const value = String(formData.get(imageSettingKey(slot)) ?? "").trim();
    if (value && !isR2PublicUrl(value)) {
      return { ok: false, error: `${IMAGE_SLOTS[slot].page} · ${IMAGE_SLOTS[slot].label}: la imagen debe subirse desde el panel.` };
    }
    entries.push([imageSettingKey(slot), value]);
  }
  return { ok: true, entries };
}
