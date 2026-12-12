import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentAdmin, permissionMatrix } from "@/lib/auth/permissions";
import { readAdminNotice } from "@/lib/admin/notice";
import { AdminNoticeToast } from "@/components/admin/AdminNoticeToast";

const nav = [
  ["Resumen", "/admin/dashboard", "dashboard:read"], ["Contenido", "/admin/contenido", "content:manage"], ["Prédicas", "/admin/predicas", "sermons:manage"],
  ["Recursos", "/admin/recursos", "resources:manage"], ["Juegos", "/admin/juegos", "content:manage"], ["Actividades", "/admin/actividades", "content:manage"],
  ["Testimonios", "/admin/testimonios", "content:manage"],
  ["Transmisiones", "/admin/transmisiones", "streams:manage"], ["Peticiones", "/admin/peticiones", "prayer:manage"], ["Miembros", "/admin/miembros", "members:manage"],
  ["Colaboraciones", "/admin/colaboraciones", "finance:manage"], ["Gastos", "/admin/gastos", "finance:manage"], ["Usuarios", "/admin/usuarios", "users:manage"], ["Media", "/admin/imagenes", "settings:manage"], ["Redes sociales", "/admin/redes-sociales", "settings:manage"], ["Configuración", "/admin/configuracion", "settings:manage"],
] as const;

export default async function AdminPanelLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const current = await getCurrentAdmin();
  if (!current) redirect("/admin/ingresar");
  const notice = await readAdminNotice();
  const visibleNav = nav.filter((item) => permissionMatrix[current.role].includes(item[2]));
  return <div className="min-h-screen bg-[#F2EFE9] font-sans text-[#1F2421] md:grid md:grid-cols-[250px_1fr]">
    <aside className="bg-[#1B365D] px-5 py-7 text-[#FAF8F5] md:min-h-screen">
      <Link href="/admin/dashboard" className="font-serif text-lg font-semibold">Gloria y <span className="text-[#C88A36]">Fuego</span></Link>
      <p className="mt-1 text-xs text-[#FAF8F5]/65">Panel · {current.role}</p>
      <nav className="mt-8 grid grid-cols-2 gap-1 md:grid-cols-1">
        {visibleNav.map(([label, href]) => <Link key={href} href={href} className="flex min-h-11 items-center rounded-xl px-3 text-sm text-[#FAF8F5]/80 transition hover:bg-[#FAF8F5]/10 hover:text-[#FAF8F5] focus-visible:outline-2 focus-visible:outline-[#C88A36]">{label}</Link>)}
      </nav>
    </aside>
    <div className="min-w-0">
      <header className="flex items-center justify-between border-b border-[#1B365D]/10 bg-[#FAF8F5]/85 px-5 py-4 backdrop-blur-md sm:px-8">
        <p className="text-sm text-muted-foreground">{current.user.name} · {current.user.email}</p>
        <form action={async () => { "use server"; const { headers } = await import("next/headers"); const { getAuth } = await import("@/lib/auth"); await getAuth().api.signOut({ headers: await headers() }); redirect("/admin/ingresar"); }}>
          <button className="text-sm font-medium text-calm hover:underline">Cerrar sesión</button>
        </form>
      </header>
      <main className="p-5 sm:p-8">{children}</main>
      <AdminNoticeToast notice={notice} />
    </div>
  </div>;
}
