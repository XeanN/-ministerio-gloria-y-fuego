// Esquemas Zod y parseadores estrictos de fechas (America/Lima) y montos para acciones CMS.
// Usado por: src/features/cms/actions.ts.

import { z } from "zod";
import type { Permission } from "@/lib/auth/permissions";

export const cmsDefinitions = {
  content: { permission: "content:manage", path: "/admin/contenido" },
  sermons: { permission: "sermons:manage", path: "/admin/predicas" },
  resources: { permission: "resources:manage", path: "/admin/recursos" },
  events: { permission: "content:manage", path: "/admin/actividades" },
  streams: { permission: "streams:manage", path: "/admin/transmisiones" },
  expenses: { permission: "finance:manage", path: "/admin/gastos" },
} as const satisfies Record<string, { permission: Permission; path: string }>;

export type CMSModule = keyof typeof cmsDefinitions;
export type ManagedContent = "content" | "sermons" | "resources" | "events" | "streams";

const slugField = z.string().trim().min(2).max(180).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const httpsUrlField = z
  .string()
  .trim()
  .url()
  .refine((value) => value.startsWith("https://"), "Debe usar HTTPS");

export const createCmsSchema = z.object({
  title: z.string().trim().min(2).max(180),
  slug: slugField.optional().or(z.literal("")),
  description: z.string().trim().max(5000).optional(),
  body: z.string().trim().max(50000).optional(),
  location: z.string().trim().max(240).optional(),
  url: httpsUrlField.optional().or(z.literal("")),
  status: z.enum(["draft", "published"]).default("draft"),
  speaker: z.string().trim().max(120).optional(),
  scripture: z.string().trim().max(240).optional(),
  startsAt: z.string().trim().optional(),
  endsAt: z.string().trim().optional(),
  coverUrl: httpsUrlField.optional().or(z.literal("")),
  categoryId: z.string().uuid().optional().or(z.literal("")),
  amount: z.string().trim().optional(),
});

export const updateContentSchema = createCmsSchema.extend({
  id: z.string().uuid(),
});

export const donationSchema = z.object({
  amount: z.string().trim().min(1),
  receivedAt: z.string().trim().min(1),
  method: z.string().trim().max(80).optional(),
  reference: z.string().trim().max(120).optional(),
});

export const prayerStatusSchema = z.enum(["new", "assigned", "in_progress", "closed"]);

export const staffSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.email(),
  password: z.string().min(12).max(128),
  role: z.enum(["editor", "intercessor", "treasurer"]),
});

export const updateUserSchema = z.object({
  id: z.string().trim().min(1),
  name: z.string().trim().min(2).max(120),
  role: z.enum(["admin", "editor", "intercessor", "treasurer"]),
  banned: z.string().optional(),
});

export const publicSettingSchema = z.object({
  facebookUrl: z.union([
    z.literal(""),
    z
      .url()
      .refine(
        (url) => new URL(url).hostname === "facebook.com" || new URL(url).hostname.endsWith(".facebook.com"),
        "Solo enlaces de Facebook",
      ),
  ]),
});

export const gameSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: slugField,
  description: z.string().trim().max(1000).optional(),
  status: z.enum(["draft", "published"]),
});

export const questionSchema = z.object({
  gameId: z.string().uuid(),
  prompt: z.string().trim().min(5).max(500),
  optionA: z.string().trim().min(1).max(180),
  optionB: z.string().trim().min(1).max(180),
  optionC: z.string().trim().max(180).optional(),
  optionD: z.string().trim().max(180).optional(),
  answerIndex: z.coerce.number().int().min(0).max(3),
  explanation: z.string().trim().max(1000).optional(),
});

export const testimonySchema = z.object({
  authorName: z.string().trim().max(100).optional(),
  body: z.string().trim().min(20).max(3000),
  consent: z.literal("on"),
  status: z.enum(["pending", "published"]),
});

function isValidCalendarDate(year: number, month: number, day: number): boolean {
  const probe = new Date(Date.UTC(year, month - 1, day));
  return (
    probe.getUTCFullYear() === year &&
    probe.getUTCMonth() === month - 1 &&
    probe.getUTCDate() === day
  );
}

/** Parsea `YYYY-MM-DDTHH:mm` (o `:ss`) validando día real del calendario en zona Lima (-05:00). */
export function parseLimaDatetime(raw: string | undefined): Date | null {
  if (!raw) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(raw.trim());
  if (!match) return null;
  const [, y, m, d, hh, mm, ss = "00"] = match;
  if (!isValidCalendarDate(Number(y), Number(m), Number(d))) return null;
  if (Number(hh) > 23 || Number(mm) > 59 || Number(ss) > 59) return null;
  const ms = Date.parse(`${y}-${m}-${d}T${hh}:${mm}:${ss}-05:00`);
  return Number.isNaN(ms) ? null : new Date(ms);
}

/** Parsea `YYYY-MM-DD` validando calendario real en mediodía Lima (-05:00). */
export function parseLimaDate(raw: string | undefined): Date | null {
  if (!raw) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!match) return null;
  const [, y, m, d] = match;
  if (!isValidCalendarDate(Number(y), Number(m), Number(d))) return null;
  const ms = Date.parse(`${y}-${m}-${d}T12:00:00-05:00`);
  return Number.isNaN(ms) ? null : new Date(ms);
}

/** Convierte un monto en soles (aceptando punto o coma) a céntimos enteros seguros para Postgres `integer`. */
export function parseAmountCents(raw: string | undefined): number | null {
  if (!raw) return null;
  const normalized = raw.trim().replace(",", ".");
  if (!/^\d+(?:\.\d{1,2})?$/.test(normalized)) return null;
  const amountCents = Math.round(Number(normalized) * 100);
  if (!Number.isFinite(amountCents) || amountCents < 1 || amountCents > 100_000_000) return null;
  return amountCents;
}

export function inferResourceFileType(url: string): string {
  const clean = url.split("?")[0]?.toLowerCase() ?? "";
  if (/\.(png|jpe?g|webp)$/.test(clean)) return "imagen";
  return "pdf";
}
