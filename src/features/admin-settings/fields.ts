// Catálogo de ajustes editables del sitio (claves de site_settings): etiquetas, grupos y helpers de horarios.
// Sin dependencias (seguro para el cliente). Usado por: settings-schema.ts, lib/content/settings.ts, actions.ts y SettingsForm.tsx.

export type SettingKey =
  | "facebookUrl" | "youtubeLive" | "youtubeChannelUrl" | "liveStreamUrl" | "scheduleText"
  | "yapeNumber" | "plinNumber" | "holderName" | "bcpAccount" | "bcpCci"
  | "interbankAccount" | "interbankCci" | "paypalUrl" | "internationalCardUrl"
  | "communityPopup" | "whatsappGroupUrl";

export type SettingField = {
  key: SettingKey;
  label: string;
  group: "envivo" | "horarios" | "popup" | "colabora";
  /** toggle: casilla; se guarda "off" solo cuando está desactivada (vacío = activado). */
  kind: "url" | "text" | "textarea" | "toggle";
  placeholder?: string;
  help?: string;
};

export const SETTING_GROUPS: Record<SettingField["group"], string> = {
  envivo: "Transmisión en vivo",
  horarios: "Horarios de reunión",
  popup: "Popup de bienvenida",
  colabora: "Cuentas de /colabora",
};

export const SETTING_FIELDS: readonly SettingField[] = [
  { key: "facebookUrl", label: "Facebook Live: enlace de la transmisión", group: "envivo", kind: "url", placeholder: "https://www.facebook.com/.../videos/...", help: "Reproductor de Facebook en En Vivo y botón «Ver en Facebook Live». El perfil público del ministerio se edita en Redes sociales." },
  { key: "youtubeLive", label: "YouTube Live: Channel ID o enlace del canal", group: "envivo", kind: "text", placeholder: "UCxxxxxxxxxxxxxxxxxxxxxx o https://www.youtube.com/channel/UC...", help: "Con el Channel ID el reproductor muestra siempre la transmisión activa del canal. También acepta un enlace fijo de video." },
  { key: "youtubeChannelUrl", label: "YouTube Live: enlace del botón (opcional)", group: "envivo", kind: "url", placeholder: "https://www.youtube.com/@TuCanal/live", help: "Botón «Ver en YouTube Live». Si lo dejas vacío se usa el canal del Channel ID. El ícono de YouTube del sitio se edita en Redes sociales." },
  { key: "liveStreamUrl", label: "Enlace directo de la transmisión en vivo", group: "envivo", kind: "url", placeholder: "https://www.youtube.com/... o https://www.facebook.com/...", help: "Botón «Ver transmisión oficial». Si hay una transmisión activa en Transmisiones, tiene prioridad." },
  { key: "scheduleText", label: "Horarios (uno por línea: Día | Hora | Detalle)", group: "horarios", kind: "textarea", placeholder: "Domingos | 9:00 a. m. – 1:00 p. m. | En vivo por Facebook" },
  { key: "communityPopup", label: "Mostrar popup de bienvenida de comunidad", group: "popup", kind: "toggle", help: "Aparece 2,5 s después de entrar al sitio público; si la persona lo cierra no vuelve a mostrarse durante 7 días. La imagen se cambia en Media." },
  { key: "whatsappGroupUrl", label: "Enlace del grupo de WhatsApp (opcional)", group: "popup", kind: "url", placeholder: "https://chat.whatsapp.com/...", help: "Botón «Unirme a la comunidad». Si lo dejas vacío, el botón lleva a /contacto." },
  { key: "yapeNumber", label: "Número Yape", group: "colabora", kind: "text", placeholder: "9XX XXX XXX" },
  { key: "plinNumber", label: "Número Plin", group: "colabora", kind: "text", placeholder: "9XX XXX XXX" },
  { key: "holderName", label: "Titular de las cuentas", group: "colabora", kind: "text" },
  { key: "bcpAccount", label: "Cuenta BCP", group: "colabora", kind: "text" },
  { key: "bcpCci", label: "CCI BCP", group: "colabora", kind: "text" },
  { key: "interbankAccount", label: "Cuenta Interbank", group: "colabora", kind: "text" },
  { key: "interbankCci", label: "CCI Interbank", group: "colabora", kind: "text" },
  { key: "paypalUrl", label: "Enlace de PayPal", group: "colabora", kind: "url", placeholder: "https://www.paypal.com/..." },
  { key: "internationalCardUrl", label: "Enlace de pago con tarjeta internacional", group: "colabora", kind: "url", placeholder: "https://..." },
];

export type SettingsValues = Record<SettingKey, string>;

export type ScheduleItem = { day: string; time: string; label: string };

/** Convierte el texto "Día | Hora | Detalle" (una línea por horario) en una lista. */
export function parseScheduleText(text: string): ScheduleItem[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.split("|").map((part) => part.trim()))
    .filter((parts) => parts[0] && parts[1])
    .slice(0, 8)
    .map(([day, time, label]) => ({ day, time, label: label ?? "" }));
}

/** "Domingos · 9:00 a. m. – 1:00 p. m." (vacío si no hay horario). */
export function formatSchedule(item: ScheduleItem | undefined, separator = " · "): string {
  return item ? `${item.day}${separator}${item.time}` : "";
}

/** Versión corta con la hora de inicio: "Domingos 9:00 a. m.". */
export function formatScheduleStart(item: ScheduleItem | undefined): string {
  return item ? `${item.day} ${item.time.split(/\s*[–-]\s*/)[0]}` : "";
}

export function scheduleToText(items: ScheduleItem[]): string {
  return items.map((item) => [item.day, item.time, item.label].filter(Boolean).join(" | ")).join("\n");
}
