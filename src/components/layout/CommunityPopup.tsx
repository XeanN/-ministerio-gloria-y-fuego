// Popup de bienvenida de comunidad: imagen promocional + botones reales (confirmar asistencia por WhatsApp y unirse).
// Tarjeta compacta en móvil y modal centrado con overlay difuminado en pantallas grandes; se descarta 7 días.
// Consume: use-community-popup.ts y next/image. Usado por: app/(public)/layout.tsx.

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { MessageCircle, Users, X } from "lucide-react";
import { useCommunityPopup } from "./use-community-popup";

type Props = {
  imageSrc: string;
  /** wa.me con el mensaje de confirmación prellenado (null si no hay número). */
  confirmHref: string | null;
  /** Grupo de WhatsApp oficial o /contacto. */
  communityHref: string;
};

const buttonBase =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#132238] sm:text-base";

export function CommunityPopup({ imageSrc, confirmHref, communityHref }: Props) {
  const { open, visible, dismiss } = useCommunityPopup();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isExternal = /^https?:\/\//.test(communityHref);

  // Al abrir: foco en cerrar, Escape cierra, Tab queda dentro del modal y el fondo no se desplaza.
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") return dismiss();
      if (event.key !== "Tab" || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, dismiss]);

  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-center justify-center p-4 transition-opacity duration-300 motion-reduce:transition-none ${visible ? "opacity-100" : "opacity-0"}`}
    >
      <div aria-hidden className="absolute inset-0 bg-[#0B1424]/70 backdrop-blur-sm" onClick={dismiss} />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-comunidad-titulo"
        aria-describedby="popup-comunidad-texto"
        className={`relative flex max-h-[calc(100dvh-2rem)] w-full max-w-[440px] flex-col overflow-hidden rounded-3xl border border-[#C6A66B]/40 bg-[#132238] text-[#FAF8F5] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] transition duration-300 motion-reduce:transition-none lg:max-w-[480px] ${visible ? "translate-y-0 scale-100" : "translate-y-4 scale-95"}`}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={dismiss}
          aria-label="Cerrar"
          className="absolute top-2 right-2 z-10 inline-flex size-11 items-center justify-center rounded-full bg-[#0B1424]/70 text-[#FAF8F5] ring-1 ring-white/20 transition hover:bg-[#0B1424] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B]"
        >
          <X className="size-5" aria-hidden />
        </button>

        <div className="overflow-y-auto overscroll-contain">
          <Image
            src={imageSrc}
            alt="¡Sé parte de nuestra comunidad! Celebración dominical en el Ministerio Gloria y Fuego"
            width={1200}
            height={770}
            sizes="(max-width: 520px) 92vw, 480px"
            unoptimized={/^https?:\/\//.test(imageSrc)}
            className="h-auto max-h-[52dvh] w-full bg-[#0B1424] object-contain"
          />

          <div className="space-y-3 px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
            <h2 id="popup-comunidad-titulo" className="sr-only">Sé parte de nuestra comunidad</h2>
            <p id="popup-comunidad-texto" className="sr-only">
              Confirma tu asistencia a la reunión de este domingo o únete a la comunidad del ministerio.
            </p>

            {confirmHref && (
              <a
                href={confirmHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={dismiss}
                className={`${buttonBase} bg-gradient-to-r from-[#D9BC7E] to-[#C6A66B] text-[#1F2421] shadow-[0_10px_30px_-10px_rgba(198,166,107,0.7)] hover:brightness-105`}
              >
                <MessageCircle className="size-5" aria-hidden />
                Confirmar asistencia por WhatsApp
              </a>
            )}
            <a
              href={communityHref}
              {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={dismiss}
              className={`${buttonBase} border border-[#C6A66B]/70 text-[#E6CF9C] hover:bg-[#C6A66B]/10`}
            >
              <Users className="size-5" aria-hidden />
              Unirme a la comunidad
            </a>
            <p className="pt-1 text-center text-xs text-[#FAF8F5]/70 sm:text-sm">
              Entrada libre · ¡Te esperamos con toda tu familia!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
