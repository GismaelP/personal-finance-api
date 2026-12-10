import Form from "next/form";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

import { localDate } from "./expense-utils";
import type { ExpenseInput } from "./types";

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
    <Form className="grid gap-4" action={submitExpense}>
      <label className="grid gap-1.5 text-sm font-medium">
        Description
        <Input
          name="description"
          value={draft.description}
          onChange={(event) => update("description", event.target.value)}
          maxLength={200}
          placeholder="e.g. Groceries"
          required
        />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Amount (USD)
        <Input
          name="amount"
          value={draft.amount}
          onChange={(event) => update("amount", event.target.value)}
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
        <NativeSelect
          name="category"
          value={draft.category}
          onChange={(event) => update("category", event.target.value)}
        >
          {categories.map((category) => (
            <NativeSelectOption key={category}>{category}</NativeSelectOption>
          ))}
        </NativeSelect>
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Date
        <Input
          name="occurred_on"
          type="date"
          value={draft.occurred_on}
          onChange={(event) => update("occurred_on", event.target.value)}
          required
        />
      </label>
      <div className="flex flex-wrap items-center gap-3">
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
  );
}
