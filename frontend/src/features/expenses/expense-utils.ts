import type { Expense } from "./types";

export function localDate() {
  const today = new Date();
  const local = new Date(today.getTime() - today.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export function sortExpenses(expenses: Expense[]) {
  return [...expenses].sort(
    (first, second) => second.occurred_on.localeCompare(first.occurred_on) || second.id - first.id,
  );
}

export function monthlyTotalInCents(expenses: Expense[], month: string) {
  return expenses.reduce(
    (sum, item) =>
      item.occurred_on.startsWith(month) ? sum + Math.round(Number(item.amount) * 100) : sum,
    0,
  );
}
