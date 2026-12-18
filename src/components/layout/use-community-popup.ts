// Estado del popup de bienvenida: aparece tras un retraso y, al cerrarlo, se recuerda en localStorage durante 7 días.
// Sin dependencias. Usado por: CommunityPopup.tsx.

"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "mfg_popup_dismissed_at";
const HIDE_FOR_MS = 7 * 24 * 60 * 60 * 1000;
const SHOW_DELAY_MS = 2500;

function dismissedRecently(): boolean {
  try {
    const at = Number(window.localStorage.getItem(STORAGE_KEY));
    return Number.isFinite(at) && at > 0 && Date.now() - at < HIDE_FOR_MS;
  } catch {
    // Navegación privada o almacenamiento bloqueado: se muestra igual.
    return false;
  }
}

/** open: montado en el DOM; visible: estado final de la animación de entrada/salida. */
export function useCommunityPopup() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (dismissedRecently()) return;
    const timer = window.setTimeout(() => setOpen(true), SHOW_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // Un frame después de montar se activa la transición de entrada.
  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  const dismiss = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      // Sin almacenamiento: solo se cierra en esta visita.
    }
    setVisible(false);
    window.setTimeout(() => setOpen(false), 200);
  }, []);

  return { open, visible, dismiss };
}
