import { formatUsd } from "@/utils/format-usd";

type DashboardSummaryProps = {
  unavailable: boolean;
  monthlyTotal: number;
  count: number;
};

export function DashboardSummary({ unavailable, monthlyTotal, count }: DashboardSummaryProps) {
  return (
    <div className="mb-7 grid gap-4 sm:grid-cols-2">
      <section className="p-6 rounded-2xl bg-indigo-700 text-white">
        <h2 className="text-sm font-medium text-indigo-100">Spent this month</h2>
        <p className="mt-2 text-3xl font-bold tabular-nums">
          {unavailable ? "—" : formatUsd(monthlyTotal / 100)}
        </p>
      </section>
      <section className="p-6 rounded-2xl border border-slate-200 bg-white">
        <h2 className="text-sm font-medium text-slate-600">Expenses recorded</h2>
        <p className="mt-2 text-3xl font-bold tabular-nums">{unavailable ? "—" : count}</p>
      </section>
    </div>
  );
}
