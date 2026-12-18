// Lectura de la configuración pública del sitio: valores de site_settings con site.ts como respaldo si están vacíos.
// Consume: db, schema (siteSettings), site.ts y admin-settings/fields.ts.
// Usado por: páginas públicas (en-vivo, predicas, colabora, comunidad, actividades), Hero, Footer y /admin/configuracion.

import { cache } from "react";
import { inArray } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";
import { siteConfig } from "@/lib/site";
import {
  parseScheduleText,
  scheduleToText,
  SETTING_FIELDS,
  type ScheduleItem,
  type SettingKey,
  type SettingsValues,
} from "@/features/admin-settings/fields";
import { settingsSchema } from "@/features/admin-settings/settings-schema";

const KEYS = SETTING_FIELDS.map((f) => f.key);

/** Solo los valores guardados en la base (vacío si no hay fila o no pasa la validación). */
export async function getStoredSettings(): Promise<SettingsValues> {
  const values = Object.fromEntries(KEYS.map((k) => [k, ""])) as SettingsValues;
  if (!isDatabaseConfigured()) return values;
  try {
    const rows = await getDb().select().from(siteSettings).where(inArray(siteSettings.key, KEYS));
    for (const row of rows) if (typeof row.value === "string") values[row.key as SettingKey] = row.value;
  } catch (error) {
    console.error("[getStoredSettings]", error);
  }
  // Un valor antiguo o manipulado que ya no cumple la validación se ignora campo por campo.
  for (const key of KEYS) {
    if (!settingsSchema.shape[key].safeParse(values[key]).success) values[key] = "";
  }
  return values;
}

/** Valores por defecto de site.ts, en el mismo formato que el formulario. */
export function getFallbackSettings(): SettingsValues {
  const a = siteConfig.donationAccounts;
  return {
    facebookUrl: siteConfig.facebookUrl ?? "", youtubeLive: "", youtubeChannelUrl: "", liveStreamUrl: "", scheduleText: scheduleToText(siteConfig.schedule),
    yapeNumber: a.yapeNumber ?? "", plinNumber: a.plinNumber ?? "", holderName: a.holderName ?? "",
    bcpAccount: a.bcpAccount ?? "", bcpCci: a.bcpCci ?? "", interbankAccount: a.interbankAccount ?? "",
    interbankCci: a.interbankCci ?? "", paypalUrl: a.paypalUrl ?? "", internationalCardUrl: a.internationalCardUrl ?? "",
    communityPopup: "", whatsappGroupUrl: "",
  };
}

export type PublicSettings = {
  facebookUrl: string | null;
  /** Channel ID de YouTube («UC…») o URL fija de video. */
  youtubeLive: string | null;
  youtubeChannelUrl: string | null;
  liveStreamUrl: string | null;
  schedule: ScheduleItem[];
  /** Popup de bienvenida de comunidad (activado salvo que se guarde "off"). */
  communityPopup: boolean;
  whatsappGroupUrl: string | null;
  donationAccounts: typeof siteConfig.donationAccounts;
};

// cache(): Footer, Hero y la página comparten una sola consulta por request.
export const getPublicSettings = cache(async (): Promise<PublicSettings> => {
  const stored = await getStoredSettings();
  const fallback = getFallbackSettings();
  const pick = (key: SettingKey) => stored[key] || fallback[key] || null;
  const schedule = parseScheduleText(stored.scheduleText);

  return {
    facebookUrl: pick("facebookUrl"),
    youtubeLive: pick("youtubeLive"),
    youtubeChannelUrl: pick("youtubeChannelUrl"),
    liveStreamUrl: pick("liveStreamUrl"),
    schedule: schedule.length ? schedule : siteConfig.schedule,
    communityPopup: stored.communityPopup !== "off",
    whatsappGroupUrl: pick("whatsappGroupUrl"),
    donationAccounts: {
      yapeNumber: pick("yapeNumber"), plinNumber: pick("plinNumber"), holderName: pick("holderName"),
      bcpAccount: pick("bcpAccount"), bcpCci: pick("bcpCci"), interbankAccount: pick("interbankAccount"),
      interbankCci: pick("interbankCci"), paypalUrl: pick("paypalUrl"), internationalCardUrl: pick("internationalCardUrl"),
    },
  };
});

/** Horarios de reunión: los de /admin/configuracion o, si no hay, los de site.ts. */
export async function getPublicSchedule(): Promise<ScheduleItem[]> {
  return (await getPublicSettings()).schedule;
}
