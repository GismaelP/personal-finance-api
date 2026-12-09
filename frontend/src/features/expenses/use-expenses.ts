import { useEffect, useState } from "react";

import { createExpense, fetchExpenses } from "./api";
import type { Expense, ExpenseInput } from "./types";

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchExpenses(controller.signal)
      .then((items) => {
        if (!controller.signal.aborted) setExpenses(items);
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoadError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setLoading(true);
    setLoadError(false);
    setAttempt((previous) => previous + 1);
  }

  async function addExpense(input: ExpenseInput) {
    const expense = await createExpense(input);
    setExpenses((items) => [...items, expense]);
  }

  return { expenses, loading, loadError, retry, addExpense };
}
