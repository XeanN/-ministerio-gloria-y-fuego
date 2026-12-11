// Consultas del balance financiero: totales del mes y acumulados, y movimientos del mes para listar y exportar.
// Consume: db, schema (donations, expenses) y types.ts. Usado por: colaboraciones/page.tsx y gastos/page.tsx.

import "server-only";
import { and, desc, gte, lt, sql } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { donations, expenses } from "@/lib/db/schema";
import { periodBounds, type FinancePeriod, type FinanceSummary, type FinanceTotals, type LedgerRow } from "./types";

function totals(incomeCents: number, expenseCents: number): FinanceTotals {
  return { incomeCents, expenseCents, netCents: incomeCents - expenseCents };
}

export async function fetchFinanceSummary(period: FinancePeriod): Promise<FinanceSummary> {
  const db = getDb();
  const { start, end } = periodBounds(period);
  const sumDonations = sql<string>`coalesce(sum(${donations.amount}), 0)::bigint`;
  const sumExpenses = sql<string>`coalesce(sum(${expenses.amount}), 0)::bigint`;

  // El acumulado llega hasta el final del mes elegido (saldo a esa fecha).
  const [monthIncome, monthExpense, accIncome, accExpense] = await Promise.all([
    db.select({ value: sumDonations }).from(donations).where(and(gte(donations.receivedAt, start), lt(donations.receivedAt, end))),
    db.select({ value: sumExpenses }).from(expenses).where(and(gte(expenses.spentAt, start), lt(expenses.spentAt, end))),
    db.select({ value: sumDonations }).from(donations).where(lt(donations.receivedAt, end)),
    db.select({ value: sumExpenses }).from(expenses).where(lt(expenses.spentAt, end)),
  ]);

  return {
    month: totals(Number(monthIncome[0]?.value ?? 0), Number(monthExpense[0]?.value ?? 0)),
    accumulated: totals(Number(accIncome[0]?.value ?? 0), Number(accExpense[0]?.value ?? 0)),
  };
}

export async function fetchMonthDonations(period: FinancePeriod): Promise<LedgerRow[]> {
  const { start, end } = periodBounds(period);
  const rows = await getDb()
    .select()
    .from(donations)
    .where(and(gte(donations.receivedAt, start), lt(donations.receivedAt, end)))
    .orderBy(desc(donations.receivedAt))
    .limit(500);
  return rows.map((row) => ({
    id: row.id,
    date: row.receivedAt.toISOString(),
    concept: row.reference || "Colaboración voluntaria",
    category: row.method || "Medio no especificado",
    amountCents: row.amount,
  }));
}

export async function fetchMonthExpenses(period: FinancePeriod): Promise<LedgerRow[]> {
  const { start, end } = periodBounds(period);
  const rows = await getDb()
    .select()
    .from(expenses)
    .where(and(gte(expenses.spentAt, start), lt(expenses.spentAt, end)))
    .orderBy(desc(expenses.spentAt))
    .limit(500);
  return rows.map((row) => ({
    id: row.id,
    date: row.spentAt.toISOString(),
    concept: row.description,
    category: row.category,
    amountCents: row.amount,
  }));
}
