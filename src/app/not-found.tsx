import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 text-center"
      style={{ background: "#FAF8F5" }}
    >
      <span
        className="text-8xl font-bold mb-4"
        style={{ color: "#C88A36", fontFamily: "var(--font-lora)" }}
      >
        404
      </span>
      <h1
        className="text-3xl font-semibold mb-3"
        style={{ color: "#1B365D", fontFamily: "var(--font-lora)" }}
      >
        Página no encontrada
      </h1>
      <p className="text-base mb-8" style={{ color: "#525B56" }}>
        Esta página no existe o fue movida. Vuelve al inicio.
      </p>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors hover:opacity-95"
        style={{ background: "#1B365D" }}
      >
        ← Volver al inicio
      </Link>
    </div>
  );
}
