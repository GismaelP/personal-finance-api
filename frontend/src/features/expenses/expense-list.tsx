import { Card } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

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
    <Card className="gap-0 py-0">
      <div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-6">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        {onViewAll && (
          <Button variant="secondary" size="sm" type="button" onClick={onViewAll}>
            View all <ArrowUpRight aria-hidden="true" size={14} />
          </Button>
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
        <p className="mx-5 mb-5 grid min-h-44 grow place-items-center rounded-2xl border border-dashed border-violet-300 bg-white/40 px-5 py-7 text-center text-sm text-muted-plum sm:mx-6">
          Your expenses will appear here once you add an entry.
        </p>
      ) : (
        <ExpenseTable expenses={expenses} />
      )}
    </Card>
  );
}
