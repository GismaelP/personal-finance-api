import type { Expense } from "@/features/expenses/types";
import { formatUsd } from "@/utils/format-usd";

const periods = ["1–7", "8–14", "15–21", "22–28", "29–end"];
const monthLabel = new Intl.DateTimeFormat("en-US", { month: "long", timeZone: "UTC" });

type SpendingChartProps = {
  expenses: Expense[];
  month: string;
  unavailable: boolean;
};

export function SpendingChart({ expenses, month, unavailable }: SpendingChartProps) {
  const groups = periods.map((label) => ({ label, cents: 0 }));
  const monthDate = new Date(`${month}-01T00:00:00Z`);
  const monthName = monthLabel.format(monthDate);
  const monthEnd = new Date(
    Date.UTC(monthDate.getUTCFullYear(), monthDate.getUTCMonth() + 1, 0),
  ).getUTCDate();
  if (monthEnd === 28) groups.pop();
  for (const expense of expenses) {
    if (expense.occurred_on.slice(0, 7) === month) {
      const group = Math.floor((Number(expense.occurred_on.slice(8, 10)) - 1) / 7);
      groups[group].cents += Math.round(Number(expense.amount) * 100);
    }
  }
  const peak = Math.max(...groups.map(({ cents }) => cents), 1);

  return (
    <section className="finance-panel px-5 py-5 sm:px-6" aria-labelledby="spending-chart-title">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="spending-chart-title" className="text-xl font-semibold tracking-tight">
          Spending by date
        </h2>
        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-800">
          {monthName}
        </span>
      </header>
      {unavailable ? (
        <p className="grid min-h-48 place-items-center text-sm text-muted-plum">
          Spending totals are unavailable while expenses are loading or couldn’t be loaded.
        </p>
      ) : (
        <>
          <ul
            aria-label={`Expense totals by date range for ${monthName}`}
            className="mt-5 grid gap-2 text-center"
            style={{ gridTemplateColumns: `repeat(${groups.length}, minmax(0, 1fr))` }}
          >
            {groups.map(({ label, cents }) => (
              <li key={label} className="min-w-0" title={formatUsd(cents / 100)}>
                <span className="sr-only">
                  {label} {monthName}, {formatUsd(cents / 100)}
                </span>
                <div
                  aria-hidden="true"
                  className="flex h-40 items-end rounded-xl bg-violet-100/65 p-1"
                >
                  <span
                    className="w-full rounded-lg bg-linear-to-t from-violet-300 to-violet-600"
                    style={{ height: cents ? `max(4px, ${(cents / peak) * 100}%)` : "2px" }}
                  />
                </div>
                <span aria-hidden="true" className="mt-2 block text-xs font-medium text-muted-plum">
                  {label}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-plum">
            {peak === 1 && groups.every(({ cents }) => cents === 0)
              ? "No expenses recorded this month."
              : "Date ranges · USD"}
          </p>
        </>
      )}
    </section>
  );
}
