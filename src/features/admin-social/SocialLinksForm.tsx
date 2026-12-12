"use client";
// Formulario de /admin/redes-sociales: un campo de enlace por red (vacío = oculta la red en la web).
// Consume: actions.ts (saveSocialLinksAction), networks.ts, SocialIcon. Usado por: app/admin/(panel)/redes-sociales/page.tsx.

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { SocialIcon } from "@/components/layout/social-icons";
import { saveSocialLinksAction } from "./actions";
import { SOCIAL_NETWORKS, type SocialValues } from "./networks";

export function SocialLinksForm({ values }: { values: SocialValues }) {
  const [state, formAction, isPending] = useActionState(saveSocialLinksAction, null);
  return (
    <form action={formAction} className="space-y-5 rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-5 shadow-warm sm:p-6">
      {SOCIAL_NETWORKS.map((network) => (
        <div key={network.key}>
          <label htmlFor={`social-${network.key}`} className="flex items-center gap-2 text-sm font-medium text-[#1F2421]">
            <span className="flex size-8 items-center justify-center rounded-full bg-[#1B365D] text-[#FAF8F5]">
              <SocialIcon network={network.key} className="size-4" />
            </span>
            {network.label}
          </label>
          <input
            id={`social-${network.key}`}
            name={network.key}
            type="url"
            inputMode="url"
            defaultValue={values[network.key]}
            placeholder={network.placeholder}
            className="mt-2 h-11 w-full rounded-xl border border-[#1B365D]/15 bg-white px-3 text-sm outline-none focus-visible:border-[#4A6B5D] focus-visible:ring-2 focus-visible:ring-[#4A6B5D]/25"
          />
          {network.key === "facebookUrl" && <p className="mt-1 text-xs text-muted-foreground">También se usa en el reproductor de Facebook de En Vivo.</p>}
          {network.key === "youtubeChannelUrl" && <p className="mt-1 text-xs text-muted-foreground">Mismo enlace del botón «Ver en YouTube Live» de En Vivo.</p>}
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button type="submit" disabled={isPending}>{isPending ? "Guardando…" : "Guardar redes sociales"}</Button>
        {state && !state.ok && <p role="alert" className="text-sm font-medium text-red-700">{state.error}</p>}
      </div>
    </form>
  );
}
