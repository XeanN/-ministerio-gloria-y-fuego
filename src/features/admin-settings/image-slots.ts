// Catálogo de imágenes editables de las secciones públicas: clave, etiqueta, sección e imagen actual de respaldo.
// Las claves en site_settings («image:<slot>») no cambian. Media (/admin/imagenes) gestiona MEDIA_SLOT_KEYS y Configuración solo SETTINGS_SLOT_KEYS.
// Sin dependencias (seguro para el cliente). Usado por: lib/content/section-images.ts, image-entries.ts, SectionImagesFields.tsx y admin-media.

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
  predicasCardDefault: { label: "Miniatura general (prédicas sin imagen propia)", page: "Prédicas", fallback: "/images/reunion-gloria-y-fuego.jpeg" },
  recursosDefault: { label: "Portada general (recursos sin imagen propia)", page: "Recursos", fallback: "/images/reunion-gloria-y-fuego.jpeg" },
  recursoBiblia: { label: "Destacado: Biblia RVR1960", page: "Recursos", fallback: "/images/reunion-gloria-y-fuego.jpeg" },
  recursoRuleta: { label: "Destacado: Ruleta de la Fe", page: "Recursos", fallback: "/images/WhatsApp Image 2026-11-22 at 3.10.54 PM (1).jpeg" },
  recursoTrivia: { label: "Destacado: Trivia para jóvenes", page: "Recursos", fallback: "/images/WhatsApp Image 2026-11-22 at 3.10.52 PM.jpeg" },
  recursoGuiaOracion: { label: "Destacado: Guía de petición de oración", page: "Recursos", fallback: "/images/WhatsApp Image 2026-11-22 at 3.10.54 PM.jpeg" },
  recursoDevocionales: { label: "Destacado: Devocionales para jóvenes", page: "Recursos", fallback: "/images/WhatsApp Image 2026-11-22 at 3.10.53 PM.jpeg" },
  recursoCultoFamilia: { label: "Destacado: Culto en familia", page: "Recursos", fallback: "/images/comunidad-gloria-y-fuego.jpeg" },
  popupImage: { label: "Imagen del popup de bienvenida", page: "Popup de bienvenida", fallback: "/images/popup-comunidad.jpg" },
  colaboraQr: { label: "Código QR de Yape / Plin", page: "Colabora", fallback: "" },
} as const satisfies Record<string, { label: string; page: string; fallback: string }>;

export type ImageSlot = keyof typeof IMAGE_SLOTS;

/** Recursos destacados (definidos en resources-data.ts) y su imagen editable. */
export const CURATED_RESOURCE_SLOTS: Record<string, ImageSlot> = {
  "biblia-rvr1960": "recursoBiblia",
  "ruleta-fe-ninos": "recursoRuleta",
  "trivia-jovenes": "recursoTrivia",
  "guia-peticion-oracion": "recursoGuiaOracion",
  "devocionales-jovenes": "recursoDevocionales",
  "culto-en-familia": "recursoCultoFamilia",
};
export type SectionImages = Record<ImageSlot, string>;

export const IMAGE_SLOT_KEYS = Object.keys(IMAGE_SLOTS) as ImageSlot[];

/** Imágenes que se quedan en /admin/configuracion (datos de colaboración). */
export const SETTINGS_SLOT_KEYS: ImageSlot[] = ["colaboraQr"];
/** Imágenes visuales generales del sitio, gestionadas en /admin/imagenes (Media). */
export const MEDIA_SLOT_KEYS: ImageSlot[] = IMAGE_SLOT_KEYS.filter((slot) => !SETTINGS_SLOT_KEYS.includes(slot));

/** Clave en site_settings y name del input del formulario. */
export function imageSettingKey(slot: ImageSlot): string {
  return `image:${slot}`;
}

export function fallbackSectionImages(): SectionImages {
  return Object.fromEntries(IMAGE_SLOT_KEYS.map((slot) => [slot, IMAGE_SLOTS[slot].fallback])) as SectionImages;
}
