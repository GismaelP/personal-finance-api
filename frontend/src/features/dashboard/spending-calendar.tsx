import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { Expense } from "@/features/expenses/types";
import { formatUsd } from "@/utils/format-usd";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const monthLabel = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const compactUsd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});
type SpendingCalendarProps = {
  expenses: Expense[];
  today: string;
  unavailable: boolean;
};

export function SpendingCalendar({ expenses, today, unavailable }: SpendingCalendarProps) {
  const [monthOffset, setMonthOffset] = useState(0);
  const current = new Date(`${today.slice(0, 7)}-01T00:00:00Z`);
  const first = new Date(
    Date.UTC(current.getUTCFullYear(), current.getUTCMonth() + monthOffset, 1),
  );
  const month = first.toISOString().slice(0, 7);
  const monthName = monthLabel.format(first);
  const days = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const offset = first.getUTCDay();
  const weeks = Math.ceil((offset + days) / 7);
  const totals = new Map<string, number>();

  for (const { occurred_on, amount } of expenses) {
    if (occurred_on.startsWith(month)) {
      totals.set(occurred_on, (totals.get(occurred_on) ?? 0) + Math.round(Number(amount) * 100));
    }
  }

  return (
    <Card
      role="region"
      className="gap-0 px-3 py-5 sm:px-5"
      aria-labelledby="spending-calendar-title"
    >
      <header className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 id="spending-calendar-title" className="text-xl font-semibold tracking-tight">
          Spending by date
        </h2>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="icon-sm"
            type="button"
            aria-label="Previous month"
            onClick={() => setMonthOffset((value) => value - 1)}
          >
            <ChevronLeft aria-hidden="true" size={16} />
          </Button>
          <p
            className="min-w-23 text-center text-xs font-semibold text-violet-900"
            aria-live="polite"
          >
            {monthName}
          </p>
          <Button
            variant="secondary"
            size="icon-sm"
            type="button"
            aria-label="Next month"
            onClick={() => setMonthOffset((value) => value + 1)}
          >
            <ChevronRight aria-hidden="true" size={16} />
          </Button>
        </div>
      </header>
      <table className="w-full table-fixed border-separate border-spacing-0.5 text-center sm:border-spacing-1">
        <caption className="sr-only">Daily expenses for {monthName}</caption>
        <thead>
          <tr>
            {weekdays.map((day) => (
              <th
                key={day}
                scope="col"
                className="pb-1 text-[0.65rem] font-semibold text-muted-plum sm:text-xs"
              >
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: weeks }, (_, week) => (
            <tr key={week}>
              {weekdays.map((weekday, index) => {
                const day = week * 7 + index - offset + 1;
                if (day < 1 || day > days) {
                  return <td key={weekday} className="h-12 rounded-lg bg-violet-100/40" />;
                }
                const date = `${month}-${String(day).padStart(2, "0")}`;
                const cents = unavailable ? 0 : (totals.get(date) ?? 0);
                return (
                  <td
                    key={weekday}
                    className={`h-12 rounded-lg align-top ${cents ? "bg-linear-to-br from-violet-200 to-sky-100 text-violet-950" : "border border-white/80 bg-white/55 text-muted-plum"} ${date === today ? "ring-1 ring-inset ring-violet-600" : ""}`}
                  >
                    <time
                      dateTime={date}
                      aria-current={date === today ? "date" : undefined}
                      className="block pt-1 text-xs font-semibold tabular-nums"
                    >
                      {day}
                    </time>
                    {cents > 0 && (
                      <span
                        title={formatUsd(cents / 100)}
                        className="block overflow-hidden text-[0.58rem] font-semibold text-ellipsis sm:text-[0.66rem]"
                      >
                        <span className="sr-only">{formatUsd(cents / 100)}</span>
                        <span aria-hidden="true">
                          {cents >= 10_000
                            ? compactUsd.format(cents / 100)
                            : formatUsd(cents / 100)}
                        </span>
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-xs text-muted-plum">
        {unavailable
          ? "Daily totals are unavailable."
          : totals.size
            ? "Daily expense totals in USD"
            : "No expenses recorded this month."}
      </p>
    </Card>
  );
}
