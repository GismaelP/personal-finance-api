import { Button } from "@/components/ui/button";

import { ExpenseTable } from "./expense-table";
import type { Expense } from "./types";

type ExpenseListProps = {
  title: string;
  expenses: Expense[];
  loading: boolean;
  loadError: boolean;
  onRetry: () => void;
  onViewAll?: () => void;
};

export function ExpenseList({
  title,
  expenses,
  loading,
  loadError,
  onRetry,
  onViewAll,
}: ExpenseListProps) {
  return (
    <section className="min-w-0 rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-4 px-5 py-5">
        <h2 className="text-lg font-bold">{title}</h2>
        {onViewAll && (
          <button
            className="text-sm font-semibold text-indigo-700 hover:underline"
            onClick={onViewAll}
          >
            View all
          </button>
        )}
      </div>
      {loading ? (
        <p className="px-5 pb-5 text-sm text-slate-600" role="status">
          Loading expenses…
        </p>
      ) : loadError ? (
        <div className="px-5 pb-5 text-sm">
          <p role="alert" className="mb-3 text-rose-700">
            Could not load expenses.
          </p>
          <Button onClick={onRetry}>Retry</Button>
        </div>
      ) : expenses.length === 0 ? (
        <p className="border-t border-slate-100 px-5 py-8 text-sm text-slate-600">
          Your expenses will appear here once you add an entry.
        </p>
      ) : (
        <ExpenseTable expenses={expenses} />
      )}
    </section>
  );
}
