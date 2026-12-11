// Imagen de una actividad (subida a R2 en WebP desde /admin/actividades); no renderiza nada si no hay imagen.
// Muestra el flyer completo (vertical u horizontal) sin recortar rostros ni textos. Consume: FramedImage. Usado por: ActivityCard.tsx.

import { FramedImage } from "@/components/media/FramedImage";

export function EventCoverImage({ src, title }: { src: string | null; title: string }) {
  if (!src) return null;
  return (
    <div className="mb-4 overflow-hidden rounded-2xl">
      <FramedImage src={src} alt={`Imagen de la actividad: ${title}`} layout="natural" maxHeightClass="max-h-[34rem]" sizes="(min-width: 1024px) 40vw, 100vw" />
    </div>
  );
}
