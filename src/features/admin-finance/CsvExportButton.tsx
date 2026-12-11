// Exporta los movimientos del mes a CSV de forma nativa (Blob + enlace temporal), sin librerías externas.
// Consume: types.ts. Usado por: LedgerList.tsx.

"use client";

import { Download } from "lucide-react";
import type { LedgerRow } from "./types";

function csvCell(value: string): string {
  // Evita inyección de fórmulas al abrir en Excel/Sheets y escapa comillas.
  const safe = /^[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

function buildCsv(rows: LedgerRow[], conceptHeader: string, categoryHeader: string): string {
  const header = ["Fecha", conceptHeader, categoryHeader, "Monto (PEN)"].map(csvCell).join(";");
  const lines = rows.map((row) =>
    [
      new Date(row.date).toLocaleDateString("es-PE", { timeZone: "America/Lima" }),
      row.concept,
      row.category,
      (row.amountCents / 100).toFixed(2),
    ].map(csvCell).join(";"),
  );
  const total = rows.reduce((sum, row) => sum + row.amountCents, 0);
  lines.push(["", "Total", "", (total / 100).toFixed(2)].map(csvCell).join(";"));
  return [header, ...lines].join("\r\n");
}

export function CsvExportButton({
  rows,
  filename,
  conceptHeader,
  categoryHeader,
}: {
  rows: LedgerRow[];
  filename: string;
  conceptHeader: string;
  categoryHeader: string;
}) {
  function handleExport() {
    // BOM UTF-8 para que Excel muestre bien las tildes; ";" es el separador habitual en Excel en español.
    const blob = new Blob(["﻿", buildCsv(rows, conceptHeader, categoryHeader)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      type="button"
      onClick={handleExport}
      disabled={rows.length === 0}
      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#1B365D]/15 bg-[#FAF8F5] px-3.5 text-xs font-semibold text-[#1B365D] transition hover:bg-[#F2EFE9] disabled:cursor-not-allowed disabled:opacity-50"
    >
      <Download className="size-3.5" aria-hidden /> Exportar CSV
    </button>
  );
}
