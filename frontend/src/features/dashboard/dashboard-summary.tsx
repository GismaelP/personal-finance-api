import { Card } from "@/components/ui/card";
import { formatUsd } from "@/utils/format-usd";

type DashboardSummaryProps = {
  unavailable: boolean;
  monthlyTotal: number;
  count: number;
};

export function DashboardSummary({ unavailable, monthlyTotal, count }: DashboardSummaryProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <section className="rounded-[1.45rem] bg-violet-800 px-4 py-4 text-white sm:px-5">
        <h2 className="text-sm font-medium text-violet-100">Spent this month</h2>
        <p className="mt-1 break-words text-xl font-semibold tracking-tight tabular-nums sm:text-2xl">
          {unavailable ? "—" : formatUsd(monthlyTotal / 100)}
        </p>
      </section>
      <Card className="gap-0 px-4 py-4 sm:px-5">
        <h2 className="text-sm font-medium text-muted-plum">Expenses recorded</h2>
        <p className="mt-1 text-xl font-semibold tracking-tight tabular-nums sm:text-2xl">
          {unavailable ? "—" : count}
        </p>
      </Card>
    </div>
  );
}
