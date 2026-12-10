"use client";

import { Plus } from "lucide-react";
import { useOptimistic, useState } from "react";

import {
  WorkspaceHeader,
  WorkspaceNavigation,
  type WorkspaceView,
} from "@/components/layout/workspace-header";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DemoSignIn } from "@/features/auth/demo-sign-in";
import { useDemoSession } from "@/features/auth/use-demo-session";
import { DashboardSummary } from "@/features/dashboard/dashboard-summary";
import { SpendingCalendar } from "@/features/dashboard/spending-calendar";
import { ExpenseForm } from "@/features/expenses/expense-form";
import { ExpenseList } from "@/features/expenses/expense-list";
import { localDate, monthlyTotalInCents, sortExpenses } from "@/features/expenses/expense-utils";
import { useExpenses } from "@/features/expenses/use-expenses";

export function FinanceWorkspace() {
  const { signedIn, signIn, signOut } = useDemoSession();

  return signedIn ? <SignedInWorkspace onSignOut={signOut} /> : <DemoSignIn onSignIn={signIn} />;
}

function SignedInWorkspace({ onSignOut }: { onSignOut: () => void }) {
  const [view, setView] = useState<WorkspaceView>("Dashboard");
  const [saving, setSaving] = useOptimistic(false);
  const { expenses, loading, loadError, retry, addExpense } = useExpenses();
  const dashboard = view === "Dashboard";
  const unavailable = loading || loadError;
  const sorted = sortExpenses(expenses);
  const today = localDate();

  return (
    <div className="px-2 py-2 sm:px-5 sm:py-5 lg:px-7">
      <div className="finance-canvas mx-auto min-h-[calc(100dvh-1rem)] max-w-400 overflow-hidden rounded-[2rem] border border-white shadow-[0_20px_70px_rgba(55,30,92,0.11)] sm:min-h-[calc(100dvh-2.5rem)]">
        <WorkspaceHeader saving={saving} onSignOut={onSignOut} />

        <div className="grid gap-5 px-4 pb-5 sm:px-7 sm:pb-7 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-6 lg:px-9 lg:pb-9">
          <WorkspaceNavigation view={view} onViewChange={setView} />
          <main className="min-w-0">
            <div className="mb-6 grid items-end gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(19rem,0.77fr)]">
              <div>
                <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-none font-semibold tracking-[-0.07em]">
                  {view}
                </h1>
                <p className="mt-3 text-sm leading-6 text-muted-plum sm:text-base">
                  {dashboard
                    ? "A snapshot of this month’s spending and your latest expenses."
                    : "View and record expenses in USD."}
                </p>
                {!dashboard && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="mt-4" type="button">
                        <Plus aria-hidden="true" size={16} /> New expense
                      </Button>
                    </DialogTrigger>
                    <DialogContent aria-describedby={undefined}>
                      <DialogHeader className="pr-10 text-left">
                        <DialogTitle className="text-xl tracking-tight">Add expense</DialogTitle>
                      </DialogHeader>
                      <ExpenseForm
                        unavailable={unavailable}
                        saving={saving}
                        onAddExpense={async (input) => {
                          setSaving(true);
                          await addExpense(input);
                        }}
                      />
                    </DialogContent>
                  </Dialog>
                )}
              </div>

              {dashboard && (
                <DashboardSummary
                  monthlyTotal={monthlyTotalInCents(expenses, today.slice(0, 7))}
                  count={expenses.length}
                  unavailable={unavailable}
                />
              )}
            </div>

            <div
              className={`grid gap-4 ${
                dashboard ? "xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)]" : ""
              }`}
            >
              {dashboard && (
                <SpendingCalendar expenses={expenses} today={today} unavailable={unavailable} />
              )}
              <ExpenseList
                title={dashboard ? "Recent expenses" : "All expenses"}
                expenses={dashboard ? sorted.slice(0, 5) : sorted}
                loading={loading}
                loadError={loadError}
                onRetry={retry}
                onViewAll={dashboard ? () => setView("Expenses") : undefined}
              />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
