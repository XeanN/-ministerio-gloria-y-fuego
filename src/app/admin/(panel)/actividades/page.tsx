import { AdminModulePage } from "@/components/admin/module-page";

export const dynamic = "force-dynamic";
export default async function EventsAdminPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const sp = await searchParams;
  return <AdminModulePage title="Actividades" description="Registra actividades y horarios confirmados." permission="content:manage" module="events" searchParams={sp} />;
}
