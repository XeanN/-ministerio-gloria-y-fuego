import { TeachingsPath, type TeachingPostItem } from "@/components/teachings/TeachingsPath";
import { getPublishedPosts } from "@/lib/content/public-data";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Enseñanzas",
  description: "Estudios bíblicos y series formativas por enfoque espiritual del Ministerio Gloria y Fuego.",
  path: "/ensenanzas",
});

export default async function TeachingsPage() {
  const items = await getPublishedPosts();
  const serialized: TeachingPostItem[] = items.map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    excerpt: item.excerpt,
    body: item.body,
    publishedAt: item.publishedAt ? item.publishedAt.toISOString() : null,
  }));

  return <TeachingsPath posts={serialized} />;
}
