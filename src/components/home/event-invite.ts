// Textos de invitación a un evento: título corto, fecha en hora de Lima y mensaje prellenado de WhatsApp.
// Sin dependencias externas. Usado por: NextEventHighlight.tsx.

const LIMA = "America/Lima";
const STARTS_WITH_ARTICLE = new Set(["el", "la", "lo", "los", "las", "un", "una", "unos", "unas", "nuestro", "nuestra", "mi", "tu", "este", "esta"]);

/** "Celebración Profética — Un Nuevo Comienzo…" → "Celebración Profética" (la parte antes del guion largo o los dos puntos). */
export function shortEventTitle(title: string): string {
  const short = title.split(/\s[—–-]\s|:\s/)[0]?.trim();
  return short && short.length >= 4 ? short : title.trim();
}

/** Artículo según la primera palabra del título: "la Celebración", "el Culto", "las Jornadas", "los Encuentros". */
function articleFor(title: string): string {
  const word = (title.split(/\s+/)[0] ?? "").toLowerCase();
  if (/(as)$/.test(word)) return "las";
  if (/(os|es)$/.test(word)) return "los";
  if (/(a|ión|dad|tad|tud|umbre|ez)$/.test(word) && !/(ma|día)$/.test(word)) return "la";
  return "el";
}

/** "domingo 13 de diciembre" en hora de Lima. */
export function eventDayLabel(date: Date): string {
  return new Intl.DateTimeFormat("es-PE", { weekday: "long", day: "numeric", month: "long", timeZone: LIMA }).format(date).replace(",", "");
}

/** "9:00 a. m." en hora de Lima. */
export function eventTimeLabel(date: Date): string {
  return new Intl.DateTimeFormat("es-PE", { hour: "numeric", minute: "2-digit", timeZone: LIMA }).format(date);
}

/** "Hola, quiero confirmar mi asistencia para la Celebración Profética del domingo 13 de diciembre" */
export function attendanceMessage(title: string, startsAt: Date): string {
  const short = shortEventTitle(title);
  const first = (short.split(/\s+/)[0] ?? "").toLowerCase();
  // Títulos que ya empiezan con artículo o son una frase ("Lo que estaba detenido…") van entre comillas.
  const name = STARTS_WITH_ARTICLE.has(first) ? `"${short}"` : `${articleFor(short)} ${short}`;
  return `Hola, quiero confirmar mi asistencia para ${name} del ${eventDayLabel(startsAt)}`;
}
