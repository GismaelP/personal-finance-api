import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatUsd } from "@/utils/format-usd";

import type { Expense } from "./types";

const dateLabel = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function ExpenseTable({ expenses }: { expenses: Expense[] }) {
  return (
    <Table
      className="min-w-[29rem] text-left text-sm"
      containerProps={{
        className: "rounded-b-[1.65rem] focus-visible:outline-2 focus-visible:outline-violet-700",
        tabIndex: 0,
        role: "region",
        "aria-label": "Expense table",
      }}
    >
      <TableHeader className="border-y border-violet-100 bg-violet-50/85 text-xs text-muted-plum">
        <TableRow className="border-violet-100">
          <TableHead scope="col" className="text-muted-plum px-5 py-3">
            Description
          </TableHead>
          <TableHead scope="col" className="text-muted-plum px-5 py-3">
            Category
          </TableHead>
          <TableHead scope="col" className="text-muted-plum px-5 py-3">
            Date
          </TableHead>
          <TableHead scope="col" className="text-muted-plum px-5 py-3 text-right">
            Amount
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="divide-y divide-dashed divide-violet-200">
        {expenses.map((item) => (
          <TableRow key={item.id} className="border-violet-200">
            <th scope="row" className="max-w-64 px-5 py-4 font-semibold wrap-break-word">
              {item.description}
            </th>
            <TableCell className="px-5 py-4 text-muted-plum">
              <Badge variant="secondary">{item.category || "Uncategorized"}</Badge>
            </TableCell>
            <TableCell className="px-5 py-4 whitespace-nowrap text-muted-plum">
              {dateLabel.format(new Date(item.occurred_on))}
            </TableCell>
            <TableCell className="px-5 py-4 text-right font-semibold tabular-nums">
              {formatUsd(Number(item.amount))}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
