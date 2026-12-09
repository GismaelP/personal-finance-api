import { API_BASE_URL } from "@/lib/api";

import type { Expense, ExpenseInput } from "./types";

const expensesUrl = `${API_BASE_URL}/api/v1/transactions`;

export async function fetchExpenses(signal: AbortSignal): Promise<Expense[]> {
  const response = await fetch(expensesUrl, { signal, cache: "no-store" });
  if (!response.ok) throw new Error(`Could not load expenses (${response.status})`);
  return response.json();
}

export async function createExpense(expense: ExpenseInput): Promise<Expense> {
  const response = await fetch(expensesUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expense),
  });
  if (!response.ok) throw new Error(`Could not save expense (${response.status})`);
  return response.json();
}
