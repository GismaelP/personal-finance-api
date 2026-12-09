import { formatUsd } from "@/utils/format-usd";

import type { Expense } from "./types";

const dateLabel = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function ExpenseTable({ expenses }: { expenses: Expense[] }) {
  return (
    <div
      className="overflow-x-auto rounded-b-[1.65rem] focus-visible:outline-2 focus-visible:outline-violet-700"
      tabIndex={0}
      role="region"
      aria-label="Expense table"
    >
      <table className="w-full min-w-[29rem] text-left text-sm">
        <thead className="border-y border-violet-100 bg-violet-50/85 text-xs text-muted-plum">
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
        <tbody className="divide-y divide-dashed divide-violet-200">
          {expenses.map((item) => (
            <tr key={item.id}>
              <th scope="row" className="max-w-64 px-5 py-4 font-semibold wrap-break-word">
                {item.description}
              </th>
              <td className="px-5 py-4 text-muted-plum">
                <span className="inline-block rounded-full bg-violet-100 px-2.5 py-1 text-xs font-semibold text-violet-800">
                  {item.category || "Uncategorized"}
                </span>
              </td>
              <td className="px-5 py-4 whitespace-nowrap text-muted-plum">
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
