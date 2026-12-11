import { notFound } from "next/navigation";
import { ContentDetail } from "@/components/content/content-detail";
import { TeachingStudyExtras } from "@/components/teachings/TeachingStudyExtras";
import { getPost } from "@/lib/content/public-data";
import { extractScriptureHint, getWeeklyApplicationSteps } from "@/lib/content/study-helpers";

export const dynamic = "force-dynamic";

export default async function TeachingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getPost(slug);
  if (!item) notFound();

  const weekly = getWeeklyApplicationSteps(item);
  const scripture = extractScriptureHint(`${item.title} ${item.excerpt ?? ""} ${item.body}`);

  return (
    <ContentDetail
      title={item.title}
      coverUrl={item.coverUrl}
      description={item.excerpt}
      body={item.body}
      backHref="/ensenanzas"
      backLabel="Enseñanzas"
      metaBadge={weekly.focus}
      publishedAt={item.publishedAt}
      showBibleLink={false}
    >
      <TeachingStudyExtras
        slug={item.slug}
        focus={weekly.focus}
        weeklySteps={weekly.steps}
        scripture={scripture}
      />
    </ContentDetail>
  );
}
