// Orquestador cliente del directorio: filtra la lista, abre el modal y refleja altas/ediciones sin recarga.
// Consume: types.ts, lifecycle-actions.ts, MembersFiltersBar.tsx, MemberCard.tsx, MemberFormModal.tsx.
// Usado por: app/admin/(panel)/miembros/page.tsx.

"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteMemberAction, setMemberActiveAction } from "./lifecycle-actions";
import { MemberCard } from "./MemberCard";
import { MemberFormModal } from "./MemberFormModal";
import { MembersFiltersBar, type BaptismFilter } from "./MembersFiltersBar";
import type { ActiveFilter, BirthdayAlert, MemberCounts, MemberItem, SpiritualStage } from "./types";

export function MembersCRM({
  members,
  counts,
  birthdaysThisMonth,
  birthdaysThisWeek,
  initialQuery,
  canDelete,
}: {
  initialQuery: string;
  canDelete: boolean;
  members: MemberItem[];
  counts: MemberCounts;
  birthdaysThisMonth: BirthdayAlert[];
  birthdaysThisWeek: BirthdayAlert[];
}) {
  const router = useRouter();
  const [items, setItems] = useState(members);
  const [query, setQuery] = useState(initialQuery);
  const [activeFilter, setActiveFilter] = useState<ActiveFilter>("active");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const [stageFilter, setStageFilter] = useState<"all" | SpiritualStage>("all");
  const [groupFilter, setGroupFilter] = useState("all");
  const [baptismFilter, setBaptismFilter] = useState<BaptismFilter>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<MemberItem | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const qDigits = q.replace(/\D/g, "");
    return items.filter((m) => {
      const matchesQuery =
        !q ||
        m.fullName.toLowerCase().includes(q) ||
        (m.district ?? "").toLowerCase().includes(q) ||
        (qDigits.length >= 3 && (m.phone ?? "").replace(/\D/g, "").includes(qDigits));
      return (
        matchesQuery &&
        (activeFilter === "all" || m.active === (activeFilter === "active")) &&
        (stageFilter === "all" || m.spiritualStage === stageFilter) &&
        (groupFilter === "all" || m.ministryGroup === groupFilter) &&
        (baptismFilter === "all" || m.baptized === (baptismFilter === "yes"))
      );
    });
  }, [items, query, activeFilter, stageFilter, groupFilter, baptismFilter]);

  function openModal(member: MemberItem | null) {
    setFeedback(null);
    setEditing(member);
    setModalOpen(true);
  }

  function handleSaved(saved: MemberItem) {
    const isNew = !items.some((m) => m.id === saved.id);
    setItems((prev) =>
      isNew
        ? [...prev, saved].sort((a, b) => a.fullName.localeCompare(b.fullName, "es"))
        : prev.map((m) => (m.id === saved.id ? saved : m)),
    );
    setModalOpen(false);
    setFeedback(isNew ? `Ficha de ${saved.fullName} creada.` : `Ficha de ${saved.fullName} actualizada.`);
    // Refresca contadores y cumpleaños calculados en el servidor.
    router.refresh();
  }

  function runLifecycle(member: MemberItem, kind: "toggle" | "delete") {
    if (kind === "delete" && !window.confirm(`¿Eliminar definitivamente la ficha de ${member.fullName}? Esta acción no se puede deshacer. Si la persona solo dejó de asistir, usa "Desactivar".`)) return;
    setFeedback(null);
    setBusyId(member.id);
    startTransition(async () => {
      const res = kind === "delete" ? await deleteMemberAction(member.id) : await setMemberActiveAction(member.id, !member.active);
      setBusyId(null);
      if (!res.ok) { setFeedback(res.error); return; }
      setItems((prev) =>
        kind === "delete" ? prev.filter((m) => m.id !== member.id) : prev.map((m) => (m.id === member.id ? { ...m, active: !m.active } : m)),
      );
      setFeedback(
        kind === "delete" ? `Ficha de ${member.fullName} eliminada.` : `Ficha de ${member.fullName} ${member.active ? "desactivada" : "reactivada"}.`,
      );
      router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {feedback ? <p role="status" className="text-sm font-medium text-calm">{feedback}</p> : <span />}
        <Button type="button" onClick={() => openModal(null)}>
          <UserPlus aria-hidden /> Nueva ficha
        </Button>
      </div>

      <MembersFiltersBar
        counts={counts}
        birthdaysThisMonth={birthdaysThisMonth}
        birthdaysThisWeek={birthdaysThisWeek}
        query={query}
        onQueryChange={setQuery}
        stageFilter={stageFilter}
        onStageFilterChange={setStageFilter}
        groupFilter={groupFilter}
        onGroupFilterChange={setGroupFilter}
        baptismFilter={baptismFilter}
        onBaptismFilterChange={setBaptismFilter}
        activeFilter={activeFilter}
        onActiveFilterChange={setActiveFilter}
        visibleCount={visible.length}
      />

      {visible.length > 0 ? (
        <ul className="grid gap-4 lg:grid-cols-2">
          {visible.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              canDelete={canDelete}
              busy={busyId === member.id}
              onEdit={openModal}
              onToggleActive={(m) => runLifecycle(m, "toggle")}
              onDelete={(m) => runLifecycle(m, "delete")}
            />
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#4A6B5D]/30 bg-[#FAF8F5]/70 p-8 text-center text-sm text-muted-foreground">
          {items.length === 0
            ? "Aún no hay fichas. Crea la primera o guarda personas desde Peticiones y Actividades."
            : "No encontramos fichas que coincidan con los filtros."}
        </div>
      )}

      <MemberFormModal open={modalOpen} member={editing} onClose={() => setModalOpen(false)} onSaved={handleSaved} />
    </div>
  );
}
