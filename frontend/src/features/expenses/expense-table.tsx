import { formatUsd } from "@/utils/format-usd";

import type { Expense } from "./types";

const dateLabel = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function ExpenseTable({ expenses }: { expenses: Expense[] }) {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Expense table">
      <table className="w-full text-left text-sm">
        <thead className="border-y border-slate-100 bg-slate-50 text-xs text-slate-600">
          <tr>
            <th scope="col" className="px-5 py-3">
              Description
            </th>
            <th scope="col" className="px-5 py-3">
              Category
            </th>
            <th scope="col" className="px-5 py-3">
              Date
            </th>
            <th scope="col" className="px-5 py-3 text-right">
              Amount
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {expenses.map((item) => (
            <tr key={item.id}>
              <th scope="row" className="max-w-64 px-5 py-4 font-semibold wrap-break-word">
                {item.description}
              </th>
              <td className="px-5 py-4 text-slate-600">{item.category || "Uncategorized"}</td>
              <td className="px-5 py-4 whitespace-nowrap text-slate-600">
                {dateLabel.format(new Date(item.occurred_on))}
              </td>
              <td className="px-5 py-4 text-right font-semibold tabular-nums">
                {formatUsd(Number(item.amount))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
