import Form from "next/form";
import { useState } from "react";

import { Button } from "@/components/ui/button";

import { localDate } from "./expense-utils";
import type { ExpenseInput } from "./types";

const field =
  "w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-sm outline-none focus-visible:ring-2 focus-visible:ring-indigo-500";
const categories = ["Food", "Transport", "Housing", "Shopping", "Health", "Other"];

function initialDraft(): ExpenseInput {
  return { description: "", amount: "", category: "Other", occurred_on: localDate() };
}

type ExpenseFormProps = {
  unavailable: boolean;
  saving: boolean;
  onAddExpense: (input: ExpenseInput) => Promise<void>;
};

export function ExpenseForm({ unavailable, saving, onAddExpense }: ExpenseFormProps) {
  const [draft, setDraft] = useState(initialDraft);
  const [feedback, setFeedback] = useState<{ message: string; error: boolean }>();

  function update(field: keyof ExpenseInput, value: string) {
    setDraft((previous) => ({ ...previous, [field]: value }));
  }

  async function submitExpense(data: FormData) {
    const description = String(data.get("description")).trim();
    if (!description) {
      setFeedback({ message: "Enter a description for this expense.", error: true });
      return;
    }

    setFeedback(undefined);
    try {
      await onAddExpense({
        description,
        amount: String(data.get("amount")),
        category: String(data.get("category")),
        occurred_on: String(data.get("occurred_on")),
      });
      setDraft(initialDraft());
      setFeedback({ message: "Expense added.", error: false });
    } catch {
      setFeedback({
        message: "Could not save the expense. Check the values and try again.",
        error: true,
      });
    }
  }

  return (
    <section className="p-5 rounded-2xl border border-slate-200 bg-white">
      <h2 className="mb-5 text-lg font-bold">Add expense</h2>
      <Form className="grid gap-4" action={submitExpense}>
        <label className="grid gap-1.5 text-sm font-medium">
          Description
          <input
            name="description"
            value={draft.description}
            onChange={(event) => update("description", event.target.value)}
            className={field}
            maxLength={200}
            placeholder="e.g. Groceries"
            required
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Amount (USD)
          <input
            name="amount"
            value={draft.amount}
            onChange={(event) => update("amount", event.target.value)}
            className={field}
            type="number"
            min="0.01"
            max="9999999999.99"
            step="0.01"
            placeholder="0.00"
            required
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Category
          <select
            name="category"
            className={field}
            value={draft.category}
            onChange={(event) => update("category", event.target.value)}
          >
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Date
          <input
            name="occurred_on"
            className={field}
            type="date"
            value={draft.occurred_on}
            onChange={(event) => update("occurred_on", event.target.value)}
            required
          />
        </label>
        <Button type="submit" disabled={saving || unavailable}>
          {saving ? "Saving…" : "Add expense"}
        </Button>
        {!saving && feedback && (
          <p
            role={feedback.error ? "alert" : "status"}
            className={feedback.error ? "text-sm text-rose-700" : "text-sm text-emerald-700"}
          >
            {feedback.message}
          </p>
        )}
      </Form>
    </section>
  );
}
