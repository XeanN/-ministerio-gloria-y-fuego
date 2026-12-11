// Conversión nativa a WebP en el navegador con <canvas> (sin librerías): máx. 1600 px de ancho y 2400 px de alto
// (flyers verticales incluidos, sin recortar), calidad 0.85. JPG/PNG/GIF → WebP; un WebP se sube tal cual.
// Sin dependencias. Usado por: components/admin/R2ImageField.tsx.

const MAX_WIDTH = 1600;
const MAX_HEIGHT = 2400;
const QUALITY = 0.85;

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("El navegador no pudo leer esta imagen.")); };
    img.src = url;
  });
}

/** Devuelve la imagen como WebP. Si ya es WebP, la mantiene tal cual. */
export async function toWebp(file: File): Promise<File> {
  if (file.type === "image/webp") return file;
  if (!file.type.startsWith("image/")) throw new Error("Selecciona un archivo de imagen.");

  const img = await loadImage(file);
  // Se reduce proporcionalmente (nunca se recorta) hasta caber en 1600 × 2400.
  const scale = Math.min(1, MAX_WIDTH / img.naturalWidth, MAX_HEIGHT / img.naturalHeight);
  const width = Math.max(1, Math.round(img.naturalWidth * scale));
  const height = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No se pudo preparar la imagen.");
  ctx.drawImage(img, 0, 0, width, height);

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", QUALITY));
  // Algunos navegadores antiguos no exportan WebP y devuelven PNG: en ese caso se sube el original.
  if (!blob || blob.type !== "image/webp") return file;
  const baseName = file.name.replace(/\.[^.]+$/, "") || "imagen";
  return new File([blob], `${baseName}.webp`, { type: "image/webp" });
}
