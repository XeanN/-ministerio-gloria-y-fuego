// Campo de imagen del panel: elige un archivo, lo convierte a WebP, lo sube a R2 y guarda la URL en un input oculto.
// Sin campo de URL externa. Consume: lib/media/to-webp.ts y /api/admin/upload.
// Usado por: components/admin/module-page.tsx y features/admin-settings/SectionImagesFields.tsx.

"use client";

import { useId, useRef, useState } from "react";
import { ImagePlus, Loader2, RefreshCw, X } from "lucide-react";
import { toWebp } from "@/lib/media/to-webp";

type Props = {
  /** name del input oculto que reciben las Server Actions (p. ej. "coverUrl"). */
  name: string;
  label: string;
  /** Carpeta del bucket; define el permiso necesario en /api/admin/upload. */
  section: "contenido" | "actividades" | "predicas" | "recursos" | "configuracion" | "imagenes";
  defaultValue?: string | null;
  /** Imagen que se muestra cuando el campo está vacío (respaldo actual del sitio). */
  fallbackSrc?: string;
  help?: string;
};

const pill =
  "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60";

export function R2ImageField({ name, label, section, defaultValue, fallbackSrc, help }: Props) {
  const inputId = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState(defaultValue ?? "");
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<{ tone: "info" | "error"; text: string } | null>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setStatus({ tone: "info", text: "Convirtiendo a WebP…" });
    setUploading(true);
    try {
      const webp = await toWebp(file);
      const localPreview = URL.createObjectURL(webp);
      setPreview((old) => { if (old) URL.revokeObjectURL(old); return localPreview; });
      setStatus({ tone: "info", text: "Subiendo imagen…" });
      const body = new FormData();
      body.set("file", webp);
      body.set("section", section);
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error || "No se pudo subir la imagen.");
      setUrl(data.url);
      setStatus({ tone: "info", text: "Imagen lista. Guarda el formulario para aplicarla." });
    } catch (error) {
      setPreview((old) => { if (old) URL.revokeObjectURL(old); return null; });
      setStatus({ tone: "error", text: error instanceof Error ? error.message : "Error al subir la imagen." });
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function clear() {
    setPreview((old) => { if (old) URL.revokeObjectURL(old); return null; });
    setUrl("");
    setStatus(null);
  }

  const shown = preview || url || fallbackSrc || "";
  const usingFallback = !preview && !url && Boolean(fallbackSrc);

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-[#1F2421]">{label}</p>
      <input type="hidden" name={name} value={url} />
      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-dashed border-[#1B365D]/20 bg-[#FAF8F5] p-3">
        <div className="relative flex h-24 w-36 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F2EFE9]">
          {shown ? (
            // eslint-disable-next-line @next/next/no-img-element -- vista previa local (blob:) o de R2
            <img src={shown} alt="" className={`h-full w-full object-cover ${usingFallback ? "opacity-60" : ""}`} />
          ) : (
            <ImagePlus className="size-6 text-[#525B56]/60" aria-hidden />
          )}
          {uploading && (
            <span className="absolute inset-0 flex items-center justify-center bg-[#1B365D]/40">
              <Loader2 className="size-6 animate-spin text-[#FAF8F5]" aria-hidden />
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileRef}
            id={inputId}
            type="file"
            accept="image/webp,image/jpeg,image/png,image/gif"
            className="sr-only"
            disabled={uploading}
            onChange={(e) => void handleFile(e.target.files?.[0])}
          />
          <label htmlFor={inputId} className={`${pill} border-[#1B365D]/15 bg-[#FAF8F5] text-[#1B365D] hover:bg-[#F2EFE9] ${uploading ? "pointer-events-none opacity-60" : ""}`}>
            {url ? <RefreshCw className="size-3.5" aria-hidden /> : <ImagePlus className="size-3.5" aria-hidden />}
            {url ? "Reemplazar imagen" : "Subir imagen"}
          </label>
          {url && (
            <button type="button" onClick={clear} disabled={uploading} className={`${pill} border-red-200 text-red-700 hover:bg-red-50`}>
              <X className="size-3.5" aria-hidden /> Quitar
            </button>
          )}
        </div>
      </div>
      {usingFallback && <p className="text-xs text-[#8A5A19]">Sin imagen propia: se muestra la imagen actual del sitio.</p>}
      {help && <p className="text-xs text-muted-foreground">{help}</p>}
      {status && (
        <p role={status.tone === "error" ? "alert" : "status"} className={`text-xs font-medium ${status.tone === "error" ? "text-red-700" : "text-[#4A6B5D]"}`}>
          {status.text}
        </p>
      )}
    </div>
  );
}
