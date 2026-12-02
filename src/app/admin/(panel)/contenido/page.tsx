import { AdminModulePage } from "@/components/admin/module-page";

export const dynamic = "force-dynamic";
export default async function ContentAdminPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const sp = await searchParams;
  return <AdminModulePage title="Enseñanzas y contenido" description="Gestiona artículos y reflexiones revisados por el ministerio." permission="content:manage" module="content" searchParams={sp} />;
}
