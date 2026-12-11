// Catálogo de imágenes editables de las secciones públicas: clave, etiqueta, sección e imagen actual de respaldo.
// Sin dependencias (seguro para el cliente). Usado por: lib/content/section-images.ts, actions.ts y SectionImagesFields.tsx.

export const IMAGE_SLOTS = {
  heroImage: { label: "Portada (Hero)", page: "Inicio", fallback: "/images/comunidad-gloria-y-fuego.jpeg" },
  homeVideoPoster: { label: "Imagen previa del video", page: "Inicio", fallback: "/images/reunion-gloria-y-fuego.jpeg" },
  homeGallery1: { label: "Galería: oración juntos", page: "Inicio", fallback: "/images/WhatsApp Image 2026-11-22 at 3.10.52 PM.jpeg" },
  homeGallery2: { label: "Galería: reunión dominical", page: "Inicio", fallback: "/images/WhatsApp Image 2026-11-22 at 3.10.53 PM.jpeg" },
  homeGallery3: { label: "Galería: adoración y unidad", page: "Inicio", fallback: "/images/WhatsApp Image 2026-11-22 at 3.10.54 PM.jpeg" },
  homeCommunity: { label: "Encuentro comunitario", page: "Inicio", fallback: "/images/WhatsApp Image 2026-11-22 at 3.10.54 PM (2).jpeg" },
  homeFamilies: { label: "Familias y niños", page: "Inicio", fallback: "/images/WhatsApp Image 2026-11-22 at 3.10.54 PM (1).jpeg" },
  homeFamilyEncounter: { label: "Encuentro familiar", page: "Inicio", fallback: "/images/WhatsApp Image 2026-11-22 at 3.10.52 PM (1).jpeg" },
  nosotrosMain: { label: "Foto principal", page: "Nosotros", fallback: "/images/reunion-gloria-y-fuego.jpeg" },
  nosotrosFamilies: { label: "Miembros y familias", page: "Nosotros", fallback: "/images/comunidad-gloria-y-fuego.jpeg" },
  nosotrosWorship: { label: "Adoración y oración", page: "Nosotros", fallback: "/images/WhatsApp Image 2026-11-22 at 3.10.54 PM.jpeg" },
  nosotrosUnity: { label: "Comunidad en unidad", page: "Nosotros", fallback: "/images/WhatsApp Image 2026-11-22 at 3.10.52 PM.jpeg" },
  comunidadMain: { label: "Foto principal", page: "Comunidad", fallback: "/images/comunidad-gloria-y-fuego.jpeg" },
  comunidadMoment1: { label: "Momento compartido 1", page: "Comunidad", fallback: "/images/reunion-gloria-y-fuego.jpeg" },
  comunidadMoment2: { label: "Momento compartido 2", page: "Comunidad", fallback: "/images/comunidad-gloria-y-fuego.jpeg" },
  comunidadMoment3: { label: "Momento compartido 3", page: "Comunidad", fallback: "/images/WhatsApp Image 2026-11-22 at 3.10.54 PM.jpeg" },
  enVivoPoster: { label: "Imagen del reproductor", page: "En vivo", fallback: "/images/reunion-gloria-y-fuego.jpeg" },
  predicasFeatured: { label: "Prédica destacada (respaldo)", page: "Prédicas", fallback: "/images/reunion-gloria-y-fuego.jpeg" },
  predicasVisit: { label: "Invitación a la reunión", page: "Prédicas", fallback: "/images/reunion-gloria-y-fuego.jpeg" },
} as const satisfies Record<string, { label: string; page: string; fallback: string }>;

export type ImageSlot = keyof typeof IMAGE_SLOTS;
export type SectionImages = Record<ImageSlot, string>;

export const IMAGE_SLOT_KEYS = Object.keys(IMAGE_SLOTS) as ImageSlot[];

/** Clave en site_settings y name del input del formulario. */
export function imageSettingKey(slot: ImageSlot): string {
  return `image:${slot}`;
}

export function fallbackSectionImages(): SectionImages {
  return Object.fromEntries(IMAGE_SLOT_KEYS.map((slot) => [slot, IMAGE_SLOTS[slot].fallback])) as SectionImages;
}
