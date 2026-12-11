import { desc } from "drizzle-orm";
import { createStaffAccount, updateUser } from "@/features/cms/admin-ops-actions";
import { requirePermission } from "@/lib/auth/permissions";
import { getDb } from "@/lib/db";
import { user } from "@/lib/db/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const dynamic = "force-dynamic";

export default async function UsersAdminPage() {
  const actor = await requirePermission("users:manage");
  const users = await getDb()
    .select({ id: user.id, name: user.name, email: user.email, role: user.role, banned: user.banned, createdAt: user.createdAt })
    .from(user)
    .orderBy(desc(user.createdAt))
    .limit(100);

  const selectClass = "h-9 w-full rounded-md border border-input bg-[#FAF8F5] px-3 text-sm";

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-night">Equipo y accesos</h1>
        <p className="mt-2 text-muted-foreground">Las cuentas se crean de forma privada; el registro público está desactivado.</p>
      </div>

      {/* Crear cuenta */}
      <form action={createStaffAccount} className="grid gap-4 rounded-2xl border border-[#E2DDD3] bg-[#FAF8F5] shadow-warm p-6 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">Nombre <Input name="name" required maxLength={120} /></label>
        <label className="space-y-2 text-sm font-medium">Correo <Input name="email" type="email" required /></label>
        <label className="space-y-2 text-sm font-medium">Contraseña inicial <Input name="password" type="password" minLength={12} required autoComplete="new-password" /></label>
        <label className="space-y-2 text-sm font-medium">
          Rol
          <select name="role" className={selectClass}>
            <option value="editor">Editor</option>
            <option value="intercessor">Responsable de oración</option>
            <option value="treasurer">Tesorero</option>
          </select>
        </label>
        <p className="text-xs leading-5 text-muted-foreground sm:col-span-2">Entrega la contraseña por un canal privado y pide al usuario cambiarla después de ingresar.</p>
        <div className="sm:col-span-2"><Button>Crear cuenta</Button></div>
      </form>

      {/* Lista de cuentas */}
      <div className="overflow-hidden rounded-2xl border border-[#E2DDD3] bg-[#FAF8F5] shadow-warm">
        <div className="border-b border-[#E2DDD3] p-5 font-semibold">Cuentas ({users.length})</div>
        <ul className="divide-y divide-[#E2DDD3]">
          {users.map((item) => (
            <li key={item.id} className="px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-medium">{item.name}</span>
                  <span className="ml-2 text-sm text-muted-foreground">{item.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-sage px-3 py-1 text-xs font-medium capitalize text-calm">{item.role}</span>
                  {item.banned && <span className="rounded-full bg-fire/10 px-3 py-1 text-xs font-medium text-fire">Suspendido</span>}
                </div>
              </div>

              {/* Edición inline — no disponible para la propia cuenta */}
              {item.id !== actor.user.id && (
                <details className="mt-3 border-t border-[#E2DDD3] pt-3">
                  <summary className="cursor-pointer text-sm font-medium text-calm hover:underline">Editar cuenta</summary>
                  <form action={updateUser} className="mt-4 grid gap-4 sm:grid-cols-2">
                    <input type="hidden" name="id" value={item.id} />
                    <label className="space-y-1.5 text-sm font-medium">
                      Nombre <Input name="name" defaultValue={item.name} required minLength={2} maxLength={120} />
                    </label>
                    <label className="space-y-1.5 text-sm font-medium">
                      Rol
                      <select name="role" defaultValue={item.role} className={selectClass}>
                        <option value="admin">Admin</option>
                        <option value="editor">Editor</option>
                        <option value="intercessor">Responsable de oración</option>
                        <option value="treasurer">Tesorero</option>
                      </select>
                    </label>
                    <label className="flex items-center gap-2 text-sm font-medium sm:col-span-2">
                      <input type="checkbox" name="banned" defaultChecked={item.banned ?? false} className="h-4 w-4 rounded border-input" />
                      Suspender acceso (el usuario no podrá ingresar)
                    </label>
                    <div className="sm:col-span-2">
                      <Button type="submit" size="sm">Guardar cambios</Button>
                    </div>
                  </form>
                </details>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
