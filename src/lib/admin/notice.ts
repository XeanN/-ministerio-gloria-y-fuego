// Aviso del panel tras crear/editar/eliminar: lo guarda una server action en una cookie corta y lo lee el layout del panel.
// Consume: next/headers. Usado por: todas las server actions del panel y app/admin/(panel)/layout.tsx.
import "server-only";
import { cookies } from "next/headers";

export const ADMIN_NOTICE_COOKIE = "gf_admin_notice";
export type AdminNoticeKind = "created" | "updated" | "deleted";
export type AdminNotice = { id: string; kind: AdminNoticeKind; text: string };

/** Registra el aviso que verá quien hizo el cambio (dura 60 s o hasta que se muestre). */
export async function setAdminNotice(kind: AdminNoticeKind, text: string) {
  const notice: AdminNotice = { id: crypto.randomUUID(), kind, text };
  (await cookies()).set(ADMIN_NOTICE_COOKIE, encodeURIComponent(JSON.stringify(notice)), {
    path: "/admin", maxAge: 60, sameSite: "lax", httpOnly: false, secure: process.env.NODE_ENV === "production",
  });
}

export async function readAdminNotice(): Promise<AdminNotice | null> {
  const raw = (await cookies()).get(ADMIN_NOTICE_COOKIE)?.value;
  if (!raw) return null;
  try {
    const value = JSON.parse(decodeURIComponent(raw)) as Partial<AdminNotice>;
    if (typeof value.id !== "string" || typeof value.text !== "string") return null;
    if (value.kind !== "created" && value.kind !== "updated" && value.kind !== "deleted") return null;
    return { id: value.id, kind: value.kind, text: value.text.slice(0, 160) };
  } catch {
    return null;
  }
}
