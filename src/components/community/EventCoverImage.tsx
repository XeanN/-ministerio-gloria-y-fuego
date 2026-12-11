// Imagen de una actividad (subida a R2 en WebP desde /admin/actividades); no renderiza nada si no hay imagen.
// Consume: next/image. Usado por: ActivitiesArchive.tsx.

import Image from "next/image";

export function EventCoverImage({ src, title }: { src: string | null; title: string }) {
  if (!src) return null;
  return (
    <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-2xl bg-[#F2EFE9]">
      {/* Ya optimizada en WebP (máx. 1600 px) al subirla: no se reprocesa. */}
      <Image src={src} alt={`Imagen de la actividad: ${title}`} fill unoptimized sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
    </div>
  );
}
