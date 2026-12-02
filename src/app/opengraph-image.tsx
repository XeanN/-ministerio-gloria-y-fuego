import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagen de marca para compartir en Facebook y WhatsApp. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background:
            "radial-gradient(ellipse at 80% 20%, rgba(200, 138, 54, 0.24) 0%, transparent 48%), radial-gradient(ellipse at 25% 110%, #4A6B5D 0%, #1B365D 68%)",
          color: "#FAF8F5",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 8, color: "#C88A36", textTransform: "uppercase" }}>
          Casa de oración · Lima, Perú
        </div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 24 }}>Ministerio Gloria y Fuego</div>
        <div style={{ fontSize: 34, marginTop: 24, opacity: 0.85 }}>
          Oración · Enseñanza · Comunidad
        </div>
      </div>
    ),
    size,
  );
}
