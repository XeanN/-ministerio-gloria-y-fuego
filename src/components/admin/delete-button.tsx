"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";

export function DeleteButton({ id, action }: { id: string; action: (formData: FormData) => Promise<void> }) {
  const [pending, startTransition] = useTransition();

  function handleClick() {
    if (!window.confirm("¿Eliminar este registro permanentemente? Esta acción no se puede deshacer.")) return;
    const fd = new FormData();
    fd.set("id", id);
    startTransition(() => { action(fd); });
  }

  return (
    <Button type="button" size="sm" variant="destructive" onClick={handleClick} disabled={pending}>
      {pending ? "Eliminando…" : "Eliminar"}
    </Button>
  );
}
