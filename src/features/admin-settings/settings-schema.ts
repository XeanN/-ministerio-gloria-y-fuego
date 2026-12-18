// Validación Zod de los ajustes del sitio (solo servidor, para no enviar Zod al navegador).
// Consume: zod. Usado por: actions.ts y lib/content/settings.ts.

import "server-only";
import { z } from "zod";
import { normalizeYouTubeLive } from "@/lib/media/live-sources";

function hostIs(url: string, domains: string[]): boolean {
  try {
    const { protocol, hostname } = new URL(url);
    return protocol === "https:" && domains.some((d) => hostname === d || hostname.endsWith(`.${d}`));
  } catch {
    return false;
  }
}

const empty = z.literal("");
const httpsUrl = z.url().refine((v) => v.startsWith("https://"), "Usa un enlace que empiece con https://");
const phone = z.string().trim().regex(/^[+\d\s-]{6,20}$/, "Número no válido.");
const account = z.string().trim().regex(/^[\d\s-]{6,30}$/, "Solo números, espacios o guiones.");

export const settingsSchema = z.object({
  facebookUrl: z.union([empty, httpsUrl.refine((v) => hostIs(v, ["facebook.com"]), "Solo enlaces de Facebook.")]),
  // Se guarda ya normalizado (Channel ID «UC…» o URL fija de video): ver normalizeYouTubeLive en actions.ts.
  youtubeLive: z.union([empty, z.string().trim().max(200).refine((v) => normalizeYouTubeLive(v) !== null, "Pega el Channel ID (UC…), un enlace /channel/UC… o un enlace fijo de video de YouTube.")]),
  youtubeChannelUrl: z.union([empty, httpsUrl.refine((v) => hostIs(v, ["youtube.com", "youtu.be"]), "Solo enlaces de YouTube.")]),
  liveStreamUrl: z.union([empty, httpsUrl.refine((v) => hostIs(v, ["facebook.com", "youtube.com", "youtu.be", "fb.watch"]), "Solo enlaces de YouTube o Facebook.")]),
  scheduleText: z.string().trim().max(600),
  communityPopup: z.union([empty, z.literal("off")]),
  whatsappGroupUrl: z.union([empty, httpsUrl.refine((v) => hostIs(v, ["chat.whatsapp.com", "whatsapp.com"]), "Solo enlaces de invitación de WhatsApp (chat.whatsapp.com).")]),
  yapeNumber: z.union([empty, phone]),
  plinNumber: z.union([empty, phone]),
  holderName: z.string().trim().max(120),
  bcpAccount: z.union([empty, account]),
  bcpCci: z.union([empty, account]),
  interbankAccount: z.union([empty, account]),
  interbankCci: z.union([empty, account]),
  paypalUrl: z.union([empty, httpsUrl.refine((v) => hostIs(v, ["paypal.com", "paypal.me"]), "Solo enlaces de PayPal.")]),
  internationalCardUrl: z.union([empty, httpsUrl]),
});
