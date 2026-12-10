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
      <div className="workspace-glass relative mx-auto min-h-[calc(100dvh-1rem)] max-w-400 overflow-hidden rounded-[2rem] border border-white shadow-[0_20px_70px_rgba(55,30,92,0.11)] sm:min-h-[calc(100dvh-2.5rem)]">
        <WorkspaceHeader saving={saving} onSignOut={onSignOut} />

        <div className="grid gap-5 px-4 pb-5 sm:px-7 sm:pb-7 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-6 lg:px-9 lg:pb-9">
          <WorkspaceNavigation view={view} onViewChange={setView} />
          <main className="mx-auto w-full min-w-0 max-w-7xl">
            <div
              className={
                dashboard
                  ? "mx-auto mb-8 max-w-xl pt-3 text-center sm:mb-10 sm:pt-7 lg:mb-12 lg:pt-10"
                  : "mb-6"
              }
            >
              <div>
                <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-none font-semibold tracking-[-0.055em]">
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
            </div>

            <div
              className={
                dashboard ? "grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.23fr)]" : ""
              }
            >
              {dashboard && (
                <>
                  <div className="xl:col-start-1 xl:row-start-2">
                    <DashboardSummary
                      monthlyTotal={monthlyTotalInCents(expenses, today.slice(0, 7))}
                      count={expenses.length}
                      unavailable={unavailable}
                    />
                  </div>
                  <div className="min-w-0 xl:col-start-1 xl:row-start-1">
                    <SpendingCalendar expenses={expenses} today={today} unavailable={unavailable} />
                  </div>
                </>
              )}
              <div
                className={
                  dashboard ? "grid min-w-0 xl:col-start-2 xl:row-span-2 xl:row-start-1" : ""
                }
              >
                <ExpenseList
                  title={dashboard ? "Recent expenses" : "All expenses"}
                  expenses={dashboard ? sorted.slice(0, 5) : sorted}
                  loading={loading}
                  loadError={loadError}
                  onRetry={retry}
                  onViewAll={dashboard ? () => setView("Expenses") : undefined}
                />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
