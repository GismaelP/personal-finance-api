import { ChartNoAxesColumnIncreasing } from "lucide-react";

export function FinanceBrand() {
  return (
    <div className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-xl bg-violet-700 shadow-sm"
      >
        <ChartNoAxesColumnIncreasing className="size-5 text-white" strokeWidth={2.5} />
      </span>
      <span className="text-sm font-bold tracking-tight sm:text-base">Personal Finance</span>
    </div>
  );
}
