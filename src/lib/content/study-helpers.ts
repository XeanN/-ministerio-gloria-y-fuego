export type SpiritualTheme = "Oración" | "Fe y Esperanza" | "Familia" | "Palabra Viva";

/** Categorías oficiales de enseñanzas: las usan el filtro de /ensenanzas y el selector de /admin/contenido. */
export const STUDY_THEMES = ["Fundamentos de Fe", "Oración", "Familia", "Vida Cristiana"] as const;
export type StudyTheme = (typeof STUDY_THEMES)[number];

/** Slug fijo de cada categoría oficial en la tabla `categories`. */
export const STUDY_THEME_SLUGS: Record<StudyTheme, string> = {
  "Fundamentos de Fe": "fundamentos-de-fe",
  "Oración": "oracion",
  "Familia": "familia",
  "Vida Cristiana": "vida-cristiana",
};

/** Categoría oficial a partir del slug guardado en `categories` (null si no es oficial). */
export function studyThemeFromSlug(slug: string | null | undefined): StudyTheme | null {
  return (Object.keys(STUDY_THEME_SLUGS) as StudyTheme[]).find((theme) => STUDY_THEME_SLUGS[theme] === slug) ?? null;
}

export function isStudyTheme(value: unknown): value is StudyTheme {
  return typeof value === "string" && (STUDY_THEMES as readonly string[]).includes(value);
}

export function inferSermonTheme(input: {
  title: string;
  description?: string | null;
  scripture?: string | null;
}): SpiritualTheme {
  const haystack = `${input.title} ${input.description ?? ""} ${input.scripture ?? ""}`.toLowerCase();
  if (haystack.includes("oraci") || haystack.includes("clamor") || haystack.includes("ayuno")) return "Oración";
  if (
    haystack.includes("famil") ||
    haystack.includes("hogar") ||
    haystack.includes("matrim") ||
    haystack.includes("niñ")
  ) {
    return "Familia";
  }
  if (
    haystack.includes("fe") ||
    haystack.includes("esperanza") ||
    haystack.includes("paz") ||
    haystack.includes("gracia")
  ) {
    return "Fe y Esperanza";
  }
  return "Palabra Viva";
}

/** Usa la categoría elegida en el panel; si no hay, la deduce del texto. */
export function inferStudyFocus(input: { title: string; excerpt?: string | null; body: string; category?: string | null }): StudyTheme {
  if (isStudyTheme(input.category)) return input.category;
  const haystack = `${input.title} ${input.excerpt ?? ""} ${input.body}`.toLowerCase();
  if (haystack.includes("oraci") || haystack.includes("ayuno") || haystack.includes("interces")) return "Oración";
  if (
    haystack.includes("famil") ||
    haystack.includes("hogar") ||
    haystack.includes("matrim") ||
    haystack.includes("hij")
  ) {
    return "Familia";
  }
  if (
    haystack.includes("evangel") ||
    haystack.includes("fe") ||
    haystack.includes("salvaci") ||
    haystack.includes("gracia")
  ) {
    return "Fundamentos de Fe";
  }
  return "Vida Cristiana";
}

export function extractScriptureHint(text: string): string | null {
  const match = text.match(
    /\b([1-3]?\s?(?:Génesis|Éxodo|Salmos?|Proverbios|Isaías|Mateo|Marcos|Lucas|Juan|Hechos|Romanos|Corintios|Gálatas|Efesios|Filipenses|Colosenses|Hebreos|Santiago|Pedro|Apocalipsis)\s+\d+(?::\d+(?:-\d+)?)?)/i,
  );
  return match ? match[1] : null;
}

const sermonThemeGuides: Record<
  SpiritualTheme,
  { keyPoints: readonly string[]; questions: readonly string[] }
> = {
  Oración: {
    keyPoints: [
      "La oración nace de la confianza en un Padre que escucha y responde con misericordia.",
      "Perseverar en el clamor cambia nuestro corazón antes que nuestras circunstancias.",
      "Interceder juntos fortalece la unidad de la familia y de toda la casa de oración.",
    ],
    questions: [
      "¿Qué situación actual necesito entregar hoy a Dios en oración confiada?",
      "¿Cómo podemos reservar un tiempo breve de oración diaria juntos en casa?",
      "¿Por qué persona cercana o familia podemos interceder esta semana?",
    ],
  },
  "Fe y Esperanza": {
    keyPoints: [
      "La fe bíblica no ignora la dificultad, sino que ancla la mirada en la fidelidad de Dios.",
      "La esperanza en Cristo guarda la mente y el corazón en medio de la incertidumbre.",
      "Recordar las promesas de la Escritura renueva nuestras fuerzas cada mañana.",
    ],
    questions: [
      "¿Qué promesa bíblica te anima cuando enfrentas días de cansancio o duda?",
      "¿De qué manera puedes compartir palabras de esperanza con alguien esta semana?",
      "¿Qué paso concreto de obediencia y fe te invita a dar este mensaje?",
    ],
  },
  Familia: {
    keyPoints: [
      "El hogar es el primer lugar donde se cultiva el amor, el perdón y la reverencia a Dios.",
      "Escuchar con paciencia y hablar con gracia transforma la convivencia diaria.",
      "Niños, jóvenes y mayores crecen firmes cuando comparten juntos la Palabra.",
    ],
    questions: [
      "¿Qué gesto de cuidado o perdón podemos practicar hoy dentro de nuestro hogar?",
      "¿Cómo podemos abrir un espacio semanal para leer un pasaje breve en familia?",
      "¿Qué enseñanza de este mensaje ayuda más a la etapa que vive nuestra familia?",
    ],
  },
  "Palabra Viva": {
    keyPoints: [
      "La Escritura ilumina las decisiones cotidianas con sabiduría y verdad.",
      "Oír la Palabra encuentra su fruto cuando se traduce en obediencia práctica.",
      "Estudiar el contexto bíblico nos afirma frente a los desafíos actuales.",
    ],
    questions: [
      "¿Cuál frase o versículo de este mensaje resonó más contigo hoy?",
      "¿Qué hábito diario te ayudará a meditar mejor en este pasaje durante la semana?",
      "¿Cómo puedes aplicar esta verdad en tu trabajo, estudios o vecindario?",
    ],
  },
};

export function getSermonStudyGuide(input: {
  title: string;
  description?: string | null;
  scripture?: string | null;
}) {
  const theme = inferSermonTheme(input);
  const guide = sermonThemeGuides[theme];

  const sentencePoints = (input.description ?? "")
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 28 && s.length <= 180)
    .slice(0, 3);

  const keyPoints =
    sentencePoints.length >= 2
      ? [...sentencePoints, ...guide.keyPoints].slice(0, 3)
      : [...guide.keyPoints];

  const questions = input.scripture
    ? [
        `Al leer ${input.scripture}, ¿qué te llama más la atención del carácter de Dios?`,
        ...guide.questions.slice(1),
      ]
    : [...guide.questions];

  return { theme, keyPoints, questions };
}

const weeklyApplicationMap: Record<StudyTheme, readonly string[]> = {
  "Fundamentos de Fe": [
    "Lee el pasaje sugerido en /biblia durante 5 minutos cada mañana.",
    "Anota una verdad central sobre la gracia y fidelidad de Jesús.",
    "Comparte con alguien de tu familia lo que aprendiste esta semana.",
  ],
  Oración: [
    "Aparta 10 minutos diarios en calma para orar por gratitud antes de pedir.",
    "Ora por una necesidad concreta de tu hogar y por una persona de la iglesia.",
    "Si llevas una carga difícil, compártela de forma privada en /peticiones.",
  ],
  Familia: [
    "Dedica una comida o noche breve para conversar y orar juntos en casa.",
    "Expresa agradecimiento o perdón a un miembro de tu familia esta semana.",
    "Invita a niños o jóvenes a leer juntos una historia breve de la Biblia.",
  ],
  "Vida Cristiana": [
    "Identifica una oportunidad de servicio o bondad en tu entorno diario.",
    "Responde con paciencia y verdad ante una situación exigente de la semana.",
    "Termina cada día entregando tus planes y descanso en manos de Dios.",
  ],
};

export function getWeeklyApplicationSteps(input: { title: string; excerpt?: string | null; body: string }) {
  const focus = inferStudyFocus(input);
  return {
    focus,
    steps: weeklyApplicationMap[focus],
  };
}

export function buildWhatsAppShareUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
