// Fuentes de transmisión en vivo permanentes (YouTube Live y Facebook Live) a partir de enlaces fijos del panel.
// Sin dependencias (seguro para cliente y servidor). Usado por: settings-schema.ts, admin-settings/actions.ts,
// app/(public)/en-vivo/page.tsx y components/media/live/*.

export type LivePlatform = "youtube" | "facebook";
export type LiveSource = { platform: LivePlatform; embedUrl: string; watchUrl: string; label: string };

const CHANNEL_ID = /^UC[\w-]{22}$/;
const VIDEO_ID = /^[\w-]{11}$/;

function parseUrl(value: string): URL | null {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

function isYouTubeHost(host: string) {
  return host === "youtu.be" || host === "youtube.com" || host.endsWith(".youtube.com") || host.endsWith("youtube-nocookie.com");
}

/** Channel ID ("UC…") desde el ID suelto, /channel/UC…, o un enlace live_stream?channel=UC…. */
export function extractYouTubeChannelId(input: string): string | null {
  const value = input.trim();
  if (CHANNEL_ID.test(value)) return value;
  const url = parseUrl(value);
  if (!url || !isYouTubeHost(url.hostname.toLowerCase())) return null;
  const fromPath = url.pathname.match(/\/channel\/(UC[\w-]{22})/)?.[1];
  const fromQuery = url.searchParams.get("channel");
  if (fromPath) return fromPath;
  return fromQuery && CHANNEL_ID.test(fromQuery) ? fromQuery : null;
}

/** ID de video desde watch?v=, youtu.be/, /live/, /embed/ o /shorts/ (transmisión fija). */
export function extractYouTubeVideoId(input: string): string | null {
  const url = parseUrl(input);
  if (!url) return null;
  const host = url.hostname.toLowerCase();
  if (!isYouTubeHost(host)) return null;
  const parts = url.pathname.split("/").filter(Boolean);
  const candidate = host === "youtu.be" ? parts[0] : url.searchParams.get("v") ?? (["live", "embed", "shorts"].includes(parts[0] ?? "") ? parts[1] : null);
  return candidate && VIDEO_ID.test(candidate) && candidate !== "live_stream" ? candidate : null;
}

/** Valor que se guarda en el panel: el Channel ID si se puede extraer; si no, la URL fija del video; si no, null (no válido). */
export function normalizeYouTubeLive(input: string): string | null {
  const value = input.trim();
  if (!value) return "";
  const channel = extractYouTubeChannelId(value);
  if (channel) return channel;
  return extractYouTubeVideoId(value) ? parseUrl(value)!.toString() : null;
}

/** Reproductor YouTube: el embed permanente del canal (live_stream) o el de un video fijo. */
export function youTubeLiveSource(stored: string | null | undefined, publicChannelUrl?: string | null): LiveSource | null {
  if (!stored) return null;
  const channel = extractYouTubeChannelId(stored);
  if (channel) {
    return {
      platform: "youtube",
      label: "YouTube",
      embedUrl: `https://www.youtube.com/embed/live_stream?channel=${channel}&autoplay=1`,
      watchUrl: publicChannelUrl || `https://www.youtube.com/channel/${channel}/live`,
    };
  }
  const video = extractYouTubeVideoId(stored);
  if (!video) return null;
  return { platform: "youtube", label: "YouTube", embedUrl: `https://www.youtube.com/embed/${video}?autoplay=1`, watchUrl: publicChannelUrl || stored };
}

/** Reproductor Facebook: un video/live concreto (plugin de video) o la página oficial (plugin de página con su línea de tiempo). */
export function facebookLiveSource(pageOrVideoUrl: string | null | undefined): LiveSource | null {
  const url = pageOrVideoUrl ? parseUrl(pageOrVideoUrl) : null;
  if (!url) return null;
  const host = url.hostname.toLowerCase();
  if (host !== "fb.watch" && host !== "facebook.com" && !host.endsWith(".facebook.com")) return null;
  const isVideo = host === "fb.watch" || /\/(videos|watch|live)\b/.test(url.pathname) || url.searchParams.has("v");
  const href = url.toString();
  const embedUrl = isVideo
    ? `https://www.facebook.com/plugins/video.php?${new URLSearchParams({ href, show_text: "false", autoplay: "true" })}`
    : `https://www.facebook.com/plugins/page.php?${new URLSearchParams({ href, tabs: "timeline", width: "500", height: "620", small_header: "false", adapt_container_width: "true", hide_cover: "false" })}`;
  return { platform: "facebook", label: "Facebook", embedUrl, watchUrl: href };
}

/** Si el enlace es de Facebook y apunta a la página (no a un video), el plugin no es 16:9. */
export function isFacebookPagePlugin(source: LiveSource) {
  return source.platform === "facebook" && source.embedUrl.includes("/plugins/page.php");
}

/**
 * Marco del reproductor según la plataforma activa:
 * - "wide": YouTube, 16:9 a todo el ancho.
 * - "vertical": video/live de Facebook (las transmisiones móviles son verticales), marco alto 9:16 centrado.
 * - "page": plugin de página de Facebook (línea de tiempo), tamaño fijo 500×620.
 */
export type PlayerFrame = "wide" | "vertical" | "page";

export function playerFrame(source: LiveSource): PlayerFrame {
  if (source.platform !== "facebook") return "wide";
  return isFacebookPagePlugin(source) ? "page" : "vertical";
}
