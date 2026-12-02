import { AdminModulePage } from "@/components/admin/module-page";

export const dynamic = "force-dynamic";
export default async function ResourcesAdminPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const sp = await searchParams;
  return <AdminModulePage title="Recursos" description="Publica guías, documentos y materiales gratuitos." permission="resources:manage" module="resources" searchParams={sp} />;
}
