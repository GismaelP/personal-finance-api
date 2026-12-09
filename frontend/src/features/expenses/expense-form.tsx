import Form from "next/form";
import { type Ref, useState } from "react";

import { Button } from "@/components/ui/button";

import { localDate } from "./expense-utils";
import type { ExpenseInput } from "./types";

const field =
  "w-full min-w-0 rounded-xl border border-violet-200 bg-white px-3 py-2.5 text-sm outline-none placeholder:text-muted-plum focus-visible:ring-2 focus-visible:ring-violet-600";
const categories = ["Food", "Transport", "Housing", "Shopping", "Health", "Other"];

function initialDraft(): ExpenseInput {
  return { description: "", amount: "", category: "Other", occurred_on: localDate() };
}

type ExpenseFormProps = {
  wide: boolean;
  descriptionRef: Ref<HTMLInputElement>;
  unavailable: boolean;
  saving: boolean;
  onAddExpense: (input: ExpenseInput) => Promise<void>;
};

export function ExpenseForm({
  wide,
  descriptionRef,
  unavailable,
  saving,
  onAddExpense,
}: ExpenseFormProps) {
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
    <section className={`finance-panel px-5 py-5 sm:px-6 ${wide ? "xl:col-span-2" : ""}`}>
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Add expense</h2>
      <Form
        className={`grid gap-4 ${wide ? "sm:grid-cols-2 xl:grid-cols-4" : ""}`}
        action={submitExpense}
      >
        <label className="grid gap-1.5 text-sm font-medium">
          Description
          <input
            name="description"
            ref={descriptionRef}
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
        <div className={`flex flex-wrap items-center gap-3 ${wide ? "col-span-full" : ""}`}>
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
        </div>
      </Form>
    </section>
  );
}
