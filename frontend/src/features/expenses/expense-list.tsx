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
    <section className="finance-panel">
      <div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-6">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        {onViewAll && (
          <button
            className="cursor-pointer rounded-full bg-violet-100 px-3 py-2 text-sm font-semibold whitespace-nowrap text-violet-800 hover:bg-violet-200 focus-visible:outline-2 focus-visible:outline-violet-700"
            onClick={onViewAll}
          >
            View all <span aria-hidden="true">↗</span>
          </button>
        )}
      </div>
      {loading ? (
        <p className="px-5 pb-5 text-sm text-muted-plum" role="status">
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
        <p className="mx-5 mb-5 grid min-h-44 place-items-center rounded-2xl border border-dashed border-violet-200 bg-violet-50/80 px-5 py-7 text-center text-sm text-muted-plum sm:mx-6">
          Your expenses will appear here once you add an entry.
        </p>
      ) : (
        <ExpenseTable expenses={expenses} />
      )}
    </section>
  );
}
