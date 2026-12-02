import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

/** Aviso visible para datos que el ministerio aún no ha entregado. */
export function PendingNote({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-dashed border-[#C88A36]/55 bg-[#FAF8F5]/90 px-4 py-3 text-sm leading-6 text-[#525B56]",
        className,
      )}
    >
      <Clock className="mt-0.5 size-4 shrink-0 text-[#C88A36]" aria-hidden />
      <div>{children}</div>
    </div>
  );
}
