// Tipos, catálogo curado y helpers de categoría para los recursos del ministerio.
// Consumido por: ResourcesCatalog, ResourcePreviewModal.

export type ResourceCategory = "Niños" | "Jóvenes" | "Familias" | "Guías de Oración";

export type PublishedResourceItem = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  fileUrl: string;
  fileType: string;
  coverUrl: string | null;
};

export type CatalogCard = {
  id: string;
  title: string;
  category: ResourceCategory;
  audienceTag: string;
  format: string;
  summary: string;
  previewText: string;
  applicationGuide: readonly string[];
  href: string;
  bibleHref: string;
  bibleLabel: string;
  coverImage: string;
};

export const RESOURCE_CATEGORIES: readonly ("Todos" | ResourceCategory)[] = [
  "Todos",
  "Niños",
  "Jóvenes",
  "Familias",
  "Guías de Oración",
];

export const BADGE_STYLES: Record<ResourceCategory, string> = {
  Niños: "bg-[#C88A36]/15 text-[#8A5A19]",
  Jóvenes: "bg-[#1B365D]/12 text-[#1B365D]",
  Familias: "bg-[#4A6B5D]/15 text-[#385448]",
  "Guías de Oración": "bg-[#EEF3F0] text-[#385448] border border-[#4A6B5D]/20",
};

export function inferCategory(item: PublishedResourceItem): ResourceCategory {
  const haystack = `${item.title} ${item.description ?? ""}`.toLowerCase();
  if (haystack.includes("niñ") || haystack.includes("escuela")) return "Niños";
  if (haystack.includes("joven") || haystack.includes("jóven") || haystack.includes("adolesc"))
    return "Jóvenes";
  if (haystack.includes("oraci") || haystack.includes("ayuno") || haystack.includes("interces"))
    return "Guías de Oración";
  return "Familias";
}

export function getAudienceTag(category: ResourceCategory): string {
  if (category === "Niños") return "Niños · Escuela dominical y hogar";
  if (category === "Jóvenes") return "Jóvenes · Estudio y células";
  if (category === "Guías de Oración") return "Intercesión · Uso personal o grupal";
  return "Familias · Toda la congregación";
}

export const CURATED_CATALOG: readonly CatalogCard[] = [
  {
    id: "biblia-rvr1960",
    title: "Biblia Reina-Valera 1960 en línea",
    category: "Familias",
    audienceTag: "Familias · Lectura diaria",
    format: "Lector bíblico",
    summary:
      "Lee capítulo por capítulo o busca pasajes por palabra clave en un lector sereno y sin distracciones.",
    previewText:
      "Accede al texto completo libro por libro desde cualquier celular o computadora, pensado para lectura devocional personal o en la mesa familiar.",
    applicationGuide: [
      "Elijan un capítulo breve (ej. Salmos 23 o Juan 3) para leer en voz alta antes de dormir.",
      "Usen el marcador de versículos en tonos cálidos para guardar promesas familiares.",
      "Compartan el pasaje del día por WhatsApp con un ser querido.",
    ],
    href: "/biblia",
    bibleHref: "/biblia?ref=Salmos%2023",
    bibleLabel: "Abrir Salmos 23",
    coverImage: "/images/reunion-gloria-y-fuego.jpeg",
  },
  {
    id: "ruleta-fe-ninos",
    title: "Ruleta de la Fe para Niños y Familias",
    category: "Niños",
    audienceTag: "Niños 6–12 años · Escuela dominical",
    format: "Juego interactivo",
    summary:
      "Gira la ruleta y responde preguntas y retos bíblicos dinámicos ideales para la escuela dominical o en casa.",
    previewText:
      "Un recurso vivo al estilo Más Impulso Play para conversar sobre historias bíblicas, memorizar versículos y orar juntos jugando.",
    applicationGuide: [
      "Organiza turnos en clase o en familia y gira la ruleta para abrir cada ronda.",
      "Lean juntos la cita bíblica de respaldo al revelar la respuesta.",
      "Cierren cada partida cumpliendo uno de los retos prácticos de gratitud u oración.",
    ],
    href: "/juegos#ruleta",
    bibleHref: "/biblia?ref=1%20Samuel%2017%3A40",
    bibleLabel: "Leer 1 Samuel 17",
    coverImage: "/images/WhatsApp Image 2026-11-22 at 3.10.54 PM (1).jpeg",
  },
  {
    id: "trivia-jovenes",
    title: "Trivia Bíblica por Niveles y Desafío Rápido",
    category: "Jóvenes",
    audienceTag: "Jóvenes · Células y grupos",
    format: "Desafío bíblico",
    summary:
      "Pon a prueba cuánto conoces de las Escrituras a través de 3 niveles progresivos y modo reloj.",
    previewText:
      "Diseñada para grupos de jóvenes y adolescentes: incluye filtro temático, temporizador opcional y el pasaje bíblico exacto en cada respuesta.",
    applicationGuide: [
      "Formen dos equipos al inicio de la reunión juvenil y activen el reloj de 20 o 45 segundos.",
      "Empiecen en Semilla y suban hacia Sabiduría según la edad del grupo.",
      "Profundicen el versículo que genere más conversación abriéndolo directo en /biblia.",
    ],
    href: "/juegos#trivia",
    bibleHref: "/biblia?ref=1%20Timoteo%204%3A12",
    bibleLabel: "Leer 1 Timoteo 4",
    coverImage: "/images/WhatsApp Image 2026-11-22 at 3.10.52 PM.jpeg",
  },
  {
    id: "guia-peticion-oracion",
    title: "Guía práctica para presentar tu petición",
    category: "Guías de Oración",
    audienceTag: "Toda la iglesia · Intercesión",
    format: "Acompañamiento",
    summary:
      "Cómo compartir un motivo de oración, versículos de consuelo y acompañamiento confidencial por nuestro equipo.",
    previewText:
      "Si atraviesas un momento difícil o quieres agradecer a Dios, puedes enviar tu petición de forma gratuita y privada para que intercedamos contigo.",
    applicationGuide: [
      "Selecciona el motivo principal de tu petición (salud, familia, provisión o paz).",
      "Lee Filipenses 4:6-7 entregando tu ansiedad delante de Dios.",
      "Envía tu motivo de forma confidencial o anónima; nuestro equipo orará por ti.",
    ],
    href: "/peticiones",
    bibleHref: "/biblia?ref=Filipenses%204%3A6-7",
    bibleLabel: "Leer Filipenses 4",
    coverImage: "/images/WhatsApp Image 2026-11-22 at 3.10.54 PM.jpeg",
  },
  {
    id: "devocionales-jovenes",
    title: "Enseñanzas y devocionales bíblicos",
    category: "Jóvenes",
    audienceTag: "Jóvenes y adultos · Estudio semanal",
    format: "Ruta de estudio",
    summary:
      "Artículos y reflexiones prácticas por etapas para fortalecer tu vida espiritual durante la semana.",
    previewText:
      "Reflexiones preparadas por el equipo del ministerio sobre oración, fundamentos de fe, familia y vida cristiana cotidiana.",
    applicationGuide: [
      "Elige una etapa de estudio y dedica 10 minutos a leer la enseñanza completa.",
      "Completa el bloque «Llévalo a tu semana» al final de la lección.",
      "Marca la enseñanza como completada para llevar tu registro personal.",
    ],
    href: "/ensenanzas",
    bibleHref: "/biblia?ref=Salmos%20119%3A105",
    bibleLabel: "Leer Salmos 119",
    coverImage: "/images/WhatsApp Image 2026-11-22 at 3.10.53 PM.jpeg",
  },
  {
    id: "culto-en-familia",
    title: "Reuniones dominicales y prédicas",
    category: "Familias",
    audienceTag: "Familias · Repaso dominical",
    format: "Video y guía",
    summary:
      "Revive nuestras prédicas dominicales con puntos clave y preguntas de conversación en casa.",
    previewText:
      "Ideal para familias que desean repasar la enseñanza del domingo en casa o conectarse desde cualquier ciudad.",
    applicationGuide: [
      "Vean o escuchen juntos el mensaje dominical desde /predicas.",
      "Respondan en familia las 3 preguntas de reflexión incluidas en cada ficha.",
      "Oren juntos por el pasaje principal antes de iniciar la semana laboral.",
    ],
    href: "/predicas",
    bibleHref: "/biblia?ref=Mateo%2018%3A20",
    bibleLabel: "Leer Mateo 18",
    coverImage: "/images/comunidad-gloria-y-fuego.jpeg",
  },
];
