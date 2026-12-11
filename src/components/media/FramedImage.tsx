// Imagen que nunca recorta: la foto completa (object-contain) sobre un fondo difuminado de sí misma.
// Sirve igual para flyers verticales y fotos horizontales. Consume: next/image y r2-public-url.
// Usado por: actividades, enseñanzas, prédicas, recursos y las fotos de sección editables desde el panel.

import Image from "next/image";
import { isRemoteImage } from "@/lib/media/r2-public-url";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Clases extra para la imagen principal (p. ej. efecto hover). */
  className?: string;
  /**
   * "fill": ocupa un contenedor con proporción fija (el padre debe ser relative + overflow-hidden).
   * "natural": el alto sigue la proporción real de la imagen, con tope `maxHeightClass`.
   */
  layout?: "fill" | "natural";
  maxHeightClass?: string;
  /** Las fotos por defecto del sitio se diseñaron para recortarse; solo las subidas al panel se enmarcan. */
  coverWhenLocal?: boolean;
};

export function FramedImage({ src, alt, sizes, priority, className = "", layout = "fill", maxHeightClass = "max-h-[36rem]", coverWhenLocal }: Props) {
  const remote = isRemoteImage(src);
  if (coverWhenLocal && !remote) {
    return <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={`object-cover ${className}`} />;
  }

  const backdrop = (
    <Image src={src} alt="" aria-hidden fill unoptimized={remote} sizes="64px" className="scale-110 object-cover opacity-60 blur-2xl" />
  );

  if (layout === "natural") {
    return (
      <div className="relative overflow-hidden bg-[#F2EFE9]">
        {backdrop}
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={1600}
          unoptimized={remote}
          priority={priority}
          sizes={sizes}
          className={`relative mx-auto h-auto w-auto max-w-full ${maxHeightClass} object-contain ${className}`}
        />
      </div>
    );
  }

  return (
    <>
      <div className="absolute inset-0 bg-[#F2EFE9]" aria-hidden />
      {backdrop}
      <Image src={src} alt={alt} fill unoptimized={remote} priority={priority} sizes={sizes} className={`object-contain ${className}`} />
    </>
  );
}
