// Formulario de /admin/configuracion agrupado por secciones; muestra el valor de site.ts como respaldo.
// Consume: fields.ts, image-slots.ts, actions.ts y SectionImagesFields.tsx. Usado por: app/admin/(panel)/configuracion/page.tsx.

"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { saveSiteSettingsAction } from "./actions";
import { SETTING_FIELDS, SETTING_GROUPS, type SettingField, type SettingsValues } from "./fields";
import { SETTINGS_SLOT_KEYS, type SectionImages } from "./image-slots";
import { SectionImagesFields } from "./SectionImagesFields";

const controlClass =
  "mt-1.5 block w-full rounded-xl border border-[#1B365D]/15 bg-[#FAF8F5] px-3 py-2 text-sm text-[#1F2421] placeholder:text-[#525B56]/60 focus:border-[#4A6B5D] focus:outline-none focus:ring-2 focus:ring-[#4A6B5D]/25";

function Field({ field, stored, fallback }: { field: SettingField; stored: string; fallback: string }) {
  const id = `ajuste-${field.key}`;
  if (field.kind === "toggle") {
    return (
      <div className="sm:col-span-2">
        <label htmlFor={id} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-medium text-[#1F2421]">
          <input id={id} name={field.key} type="checkbox" defaultChecked={stored !== "off"} className="size-5 accent-[#4A6B5D]" />
          {field.label}
        </label>
        {field.help && <p className="mt-1 text-xs text-muted-foreground">{field.help}</p>}
      </div>
    );
  }
  return (
    <div className={field.kind === "textarea" ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="text-sm font-medium text-[#1F2421]">{field.label}</label>
      {field.kind === "textarea" ? (
        <textarea id={id} name={field.key} defaultValue={stored} rows={4} maxLength={600} placeholder={field.placeholder} className={controlClass} />
      ) : (
        <input id={id} name={field.key} type={field.kind === "url" ? "url" : "text"} defaultValue={stored} placeholder={field.placeholder} className={`${controlClass} h-10`} />
      )}
      {field.help && <p className="mt-1 text-xs text-muted-foreground">{field.help}</p>}
      {!stored && (
        <p className="mt-1 text-xs text-[#8A5A19]">
          {fallback ? <>Vacío: se usa el valor de respaldo «{fallback.split("\n")[0]}».</> : "Vacío: en la web se muestra como pendiente."}
        </p>
      )}
    </div>
  );
}

export function SettingsForm({ stored, fallback, images }: { stored: SettingsValues; fallback: SettingsValues; images: Partial<SectionImages> }) {
  const [state, formAction, isPending] = useActionState(saveSiteSettingsAction, null);

  return (
    <form action={formAction} className="space-y-6">
      {(Object.keys(SETTING_GROUPS) as SettingField["group"][]).map((group) => (
        <fieldset key={group} className="rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-5 shadow-warm sm:p-6">
          <legend className="px-1 font-serif text-lg font-semibold text-[#1F2421]">{SETTING_GROUPS[group]}</legend>
          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            {SETTING_FIELDS.filter((f) => f.group === group).map((field) => (
              <Field key={field.key} field={field} stored={stored[field.key]} fallback={fallback[field.key]} />
            ))}
          </div>
        </fieldset>
      ))}

      <SectionImagesFields
        slots={SETTINGS_SLOT_KEYS}
        stored={images}
        section="configuracion"
        title="Colabora"
        description="Código QR oficial de Yape / Plin que se muestra en /colabora. Las demás imágenes del sitio se gestionan en Media."
      />

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={isPending}>{isPending ? "Guardando…" : "Guardar configuración"}</Button>
        {state?.ok && <p role="status" className="text-sm font-medium text-[#4A6B5D]">Configuración guardada.</p>}
        {state && !state.ok && <p role="alert" className="text-sm font-medium text-red-700">{state.error}</p>}
      </div>
    </form>
  );
}
