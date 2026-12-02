import { AdminModulePage } from "@/components/admin/module-page";

export const dynamic = "force-dynamic";
export default async function SermonsAdminPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const sp = await searchParams;
  return <AdminModulePage title="Prédicas" description="Organiza mensajes y enlaces de video oficiales." permission="sermons:manage" module="sermons" searchParams={sp} />;
}
