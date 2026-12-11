// Panel CMS genérico: formulario de creación, filtros y lista editable por módulo.
// Consume: module-queries.ts, cms/actions. Usado por todas las páginas de /admin/(panel).

import { createCMSItem, updateContent, updateContentStatus, deleteContent } from "@/features/cms/actions";
import type { CMSModule, ManagedContent } from "@/features/cms/schemas";
import { requirePermission, type Permission } from "@/lib/auth/permissions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MediaUploadField } from "@/components/admin/media-upload-field";
import { R2ImageField } from "@/components/admin/R2ImageField";
import { DeleteButton } from "@/components/admin/delete-button";
import { fetchModuleRows, toDatetimeLocal } from "@/components/admin/module-queries";

export async function AdminModulePage({
  title,
  description,
  permission,
  module,
  searchParams,
}: {
  title: string;
  description: string;
  permission: Permission;
  module: CMSModule;
  searchParams?: { q?: string; status?: string };
}) {
  const actor = await requirePermission(permission);
  const isAdmin = actor.role === "admin";
  const q = searchParams?.q?.trim() ?? "";
  const sf = searchParams?.status ?? "all";

  const { rows, cats } = await fetchModuleRows(module, q, sf);

  const createAction = createCMSItem.bind(null, module);
  const statusAction = module !== "expenses" ? updateContentStatus.bind(null, module as ManagedContent) : undefined;
  const editAction = module !== "expenses" ? updateContent.bind(null, module as ManagedContent) : undefined;
  const delAction = isAdmin && module !== "expenses" ? deleteContent.bind(null, module as ManagedContent) : undefined;

  const selectClass = "h-10 w-full rounded-md border border-input bg-[#FAF8F5] px-3 text-sm";

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <p className="text-sm font-medium text-calm">Administración</p>
        <h1 className="font-serif mt-2 text-3xl font-semibold text-night">{title}</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
      </div>

      {/* Crear registro */}
      <section className="rounded-2xl border border-[#E2DDD3] bg-[#FAF8F5] shadow-warm p-5 sm:p-7">
        <h2 className="font-serif text-xl font-semibold text-night">Crear registro</h2>
        <p className="mt-1 text-sm text-muted-foreground">Se guarda como borrador hasta que lo marques como publicado.</p>
        <form action={createAction} className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="space-y-1.5 text-sm font-medium">
            {module === "expenses" ? "Descripción del gasto" : "Título"}
            <Input name="title" required minLength={2} maxLength={180} />
          </label>
          {module !== "expenses" && (
            <label className="space-y-1.5 text-sm font-medium">
              Slug (URL) <Input name="slug" required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" placeholder="titulo-del-contenido" />
            </label>
          )}
          {module === "content" && (
            <>
              <label className="space-y-1.5 text-sm font-medium md:col-span-2">
                Contenido <Textarea name="body" rows={7} placeholder="Añade aquí el texto revisado por el ministerio" />
              </label>
              <div className="md:col-span-2">
                <R2ImageField name="coverUrl" label="Imagen de portada" section="contenido" help="Se convierte a WebP (máx. 1600 px) y se guarda en R2." />
              </div>
              {cats.length > 0 && (
                <label className="space-y-1.5 text-sm font-medium">
                  Categoría
                  <select name="categoryId" className={selectClass}>
                    <option value="">Detectar según el texto</option>
                    {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </label>
              )}
            </>
          )}
          {module !== "content" && module !== "expenses" && (
            <label className="space-y-1.5 text-sm font-medium md:col-span-2">
              Descripción <Textarea name="description" rows={3} />
            </label>
          )}
          {(module === "sermons" || module === "streams") && (
            <label className="space-y-1.5 text-sm font-medium md:col-span-2">
              {module === "sermons" ? "Enlace de video (YouTube o Facebook)" : "Enlace de la transmisión"}
              <Input type="url" name="url" required />
            </label>
          )}
          {module === "resources" && <div className="md:col-span-2"><MediaUploadField /></div>}
          {module === "sermons" && (
            <>
              <label className="space-y-1.5 text-sm font-medium">Predicador <Input name="speaker" maxLength={120} /></label>
              <label className="space-y-1.5 text-sm font-medium">Texto bíblico (ej. Juan 3:16) <Input name="scripture" maxLength={240} /></label>
            </>
          )}
          {module === "events" && (
            <>
              <label className="space-y-1.5 text-sm font-medium">Lugar (opcional) <Input name="location" maxLength={240} /></label>
              <label className="space-y-1.5 text-sm font-medium">Fecha y hora inicio <Input name="startsAt" type="datetime-local" required /></label>
              <label className="space-y-1.5 text-sm font-medium">Fecha y hora fin (opcional) <Input name="endsAt" type="datetime-local" /></label>
            </>
          )}
          {module === "expenses" && (
            <>
              <label className="space-y-1.5 text-sm font-medium">Monto (S/) <Input name="amount" type="number" min="0.01" step="0.01" required /></label>
              <label className="space-y-1.5 text-sm font-medium">Categoría <Input name="speaker" maxLength={120} /></label>
              <label className="space-y-1.5 text-sm font-medium">Fecha del gasto <Input name="startsAt" type="date" required /></label>
            </>
          )}
          {module !== "expenses" && (
            <label className="space-y-1.5 text-sm font-medium">
              Estado
              <select name="status" className={selectClass}>
                <option value="draft">Borrador</option>
                <option value="published">Publicado</option>
              </select>
            </label>
          )}
          <div className="flex items-end">
            <Button type="submit">{module === "expenses" ? "Registrar gasto" : "Guardar"}</Button>
          </div>
        </form>
      </section>

      {/* Búsqueda y filtro */}
      {module !== "expenses" && (
        <form method="GET" className="flex flex-wrap gap-3">
          <Input name="q" defaultValue={q} placeholder="Buscar por título…" className="max-w-xs" />
          <select name="status" defaultValue={sf} className="h-10 rounded-md border border-input bg-[#FAF8F5] px-3 text-sm">
            <option value="all">Todos los estados</option>
            <option value="draft">Borrador</option>
            <option value="published">Publicado</option>
          </select>
          <Button type="submit" variant="outline">Filtrar</Button>
          {(q || sf !== "all") && (
            <a href="?" className="inline-flex h-10 items-center rounded-md border border-input px-4 text-sm text-muted-foreground hover:bg-sage">Limpiar</a>
          )}
        </form>
      )}

      {/* Lista de registros */}
      <section className="overflow-hidden rounded-2xl border border-[#E2DDD3] bg-[#FAF8F5] shadow-warm">
        <div className="border-b border-[#E2DDD3] px-5 py-4">
          <h2 className="font-serif font-semibold text-night">Registros ({rows.length})</h2>
        </div>
        {rows.length ? (
          <ul className="divide-y divide-[#E2DDD3]">
            {rows.map((row) => (
              <li key={row.id} className="px-5 py-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-night">{row.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{row.detail}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {statusAction ? (
                      <form action={statusAction} className="flex items-center gap-2">
                        <input type="hidden" name="id" value={row.id} />
                        <select name="status" defaultValue={row.status} className="h-9 rounded-md border border-input bg-[#FAF8F5] px-3 text-sm">
                          <option value="draft">Borrador</option>
                          <option value="published">Publicado</option>
                        </select>
                        <Button size="sm" variant="outline">Actualizar</Button>
                      </form>
                    ) : (
                      <span className="rounded-full bg-sage px-3 py-1 text-xs font-medium capitalize text-calm">{row.status}</span>
                    )}
                    {delAction && <DeleteButton id={row.id} action={delAction} />}
                  </div>
                </div>

                {/* Formulario de edición inline */}
                {editAction && (
                  <details className="mt-3 border-t border-[#E2DDD3] pt-3">
                    <summary className="cursor-pointer text-sm font-medium text-calm hover:underline">Editar campos</summary>
                    <form action={editAction} className="mt-4 grid gap-4 md:grid-cols-2">
                      <input type="hidden" name="id" value={row.id} />

                      <label className="space-y-1.5 text-sm font-medium">
                        Título <Input name="title" defaultValue={row.title} required minLength={2} maxLength={180} />
                      </label>
                      {module !== "streams" && (
                        <label className="space-y-1.5 text-sm font-medium">
                          Slug <Input name="slug" defaultValue={row.slug ?? ""} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" />
                        </label>
                      )}

                      {module === "content" && (
                        <>
                          <label className="space-y-1.5 text-sm font-medium md:col-span-2">
                            Contenido <Textarea name="body" rows={6} defaultValue={row.body ?? ""} />
                          </label>
                          <label className="space-y-1.5 text-sm font-medium md:col-span-2">
                            Extracto / descripción <Textarea name="description" rows={2} defaultValue={row.description ?? ""} />
                          </label>
                          <div className="md:col-span-2">
                            <R2ImageField name="coverUrl" label="Imagen de portada" section="contenido" defaultValue={row.coverUrl} />
                          </div>
                          {cats.length > 0 && (
                            <label className="space-y-1.5 text-sm font-medium">
                              Categoría
                              <select name="categoryId" defaultValue={row.categoryId ?? ""} className={selectClass}>
                                <option value="">Detectar según el texto</option>
                                {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                              </select>
                            </label>
                          )}
                        </>
                      )}

                      {module === "sermons" && (
                        <>
                          <label className="space-y-1.5 text-sm font-medium md:col-span-2">
                            Descripción <Textarea name="description" rows={3} defaultValue={row.description ?? ""} />
                          </label>
                          <label className="space-y-1.5 text-sm font-medium">
                            Predicador <Input name="speaker" defaultValue={row.speaker ?? ""} maxLength={120} />
                          </label>
                          <label className="space-y-1.5 text-sm font-medium">
                            Texto bíblico <Input name="scripture" defaultValue={row.scripture ?? ""} maxLength={240} placeholder="ej. Juan 3:16" />
                          </label>
                          <label className="space-y-1.5 text-sm font-medium md:col-span-2">
                            Enlace de video (YouTube o Facebook) <Input type="url" name="url" defaultValue={row.videoUrl ?? ""} />
                          </label>
                        </>
                      )}

                      {module === "resources" && (
                        <>
                          <label className="space-y-1.5 text-sm font-medium md:col-span-2">
                            Descripción <Textarea name="description" rows={3} defaultValue={row.description ?? ""} />
                          </label>
                          <label className="space-y-1.5 text-sm font-medium md:col-span-2">
                            URL del archivo <Input type="url" name="url" defaultValue={row.fileUrl ?? ""} />
                          </label>
                        </>
                      )}

                      {module === "events" && (
                        <>
                          <label className="space-y-1.5 text-sm font-medium md:col-span-2">
                            Descripción <Textarea name="description" rows={3} defaultValue={row.description ?? ""} />
                          </label>
                          <label className="space-y-1.5 text-sm font-medium">
                            Lugar <Input name="location" defaultValue={row.location ?? ""} maxLength={240} />
                          </label>
                          <div className="md:col-span-2 grid gap-4 md:grid-cols-2">
                            <label className="space-y-1.5 text-sm font-medium">
                              Inicio <Input type="datetime-local" name="startsAt" defaultValue={toDatetimeLocal(row.startsAt)} required />
                            </label>
                            <label className="space-y-1.5 text-sm font-medium">
                              Fin (opcional) <Input type="datetime-local" name="endsAt" defaultValue={toDatetimeLocal(row.endsAt)} />
                            </label>
                          </div>
                        </>
                      )}

                      {module === "streams" && (
                        <label className="space-y-1.5 text-sm font-medium md:col-span-2">
                          Enlace de transmisión <Input type="url" name="url" defaultValue={row.url ?? ""} />
                        </label>
                      )}

                      <label className="space-y-1.5 text-sm font-medium">
                        Estado
                        <select name="status" defaultValue={row.status} className={selectClass}>
                          <option value="draft">Borrador</option>
                          <option value="published">Publicado</option>
                        </select>
                      </label>

                      <div className="flex items-end">
                        <Button type="submit" size="sm">Guardar cambios</Button>
                      </div>
                    </form>
                  </details>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-5 py-8 text-sm text-muted-foreground">
            {q || sf !== "all" ? "No hay resultados para este filtro." : "Todavía no hay registros. Agrega contenido confirmado por el ministerio."}
          </p>
        )}
      </section>
    </div>
  );
}
