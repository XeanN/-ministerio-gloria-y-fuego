import { SermonsArchive, type SermonListItem } from "@/components/sermons/SermonsArchive";
import { getSocialHref } from "@/lib/content/social-links";
import { getPublishedSermons } from "@/lib/content/public-data";
import { getPublicSettings } from "@/lib/content/settings";
import { normalizeVideoEmbedUrl } from "@/lib/content/video";
import { pageMetadata } from "@/lib/seo";
import { formatSchedule } from "@/features/admin-settings/fields";
import { getSectionImages } from "@/lib/content/section-images";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Prédicas",
  description: "Archivo audiovisual de prédicas y mensajes bíblicos del Ministerio Gloria y Fuego.",
  path: "/predicas",
});

export default async function SermonsPage() {
  const [items, settings, images] = await Promise.all([getPublishedSermons(), getPublicSettings(), getSectionImages()]);

  const serialized: SermonListItem[] = items.map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    description: item.description,
    speaker: item.speaker,
    scripture: item.scripture,
    publishedAt: item.publishedAt ? item.publishedAt.toISOString() : null,
    videoUrl: item.videoUrl,
    embedUrl: normalizeVideoEmbedUrl(item.videoUrl),
    coverUrl: item.coverUrl,
  }));

  return <SermonsArchive sermons={serialized} facebookUrl={await getSocialHref("socialFacebookUrl")} scheduleLabel={formatSchedule(settings.schedule[0])} featuredImage={images.predicasFeatured} visitImage={images.predicasVisit} cardImage={images.predicasCardDefault} />;
}
