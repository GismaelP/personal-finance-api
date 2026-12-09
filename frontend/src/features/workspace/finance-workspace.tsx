"use client";

import { useOptimistic, useState } from "react";

import { WorkspaceHeader, type WorkspaceView } from "@/components/layout/workspace-header";
import { DemoSignIn } from "@/features/auth/demo-sign-in";
import { useDemoSession } from "@/features/auth/use-demo-session";
import { DashboardSummary } from "@/features/dashboard/dashboard-summary";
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

  return (
    <>
      <WorkspaceHeader view={view} saving={saving} onViewChange={setView} onSignOut={onSignOut} />

      <main className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12">
        <div className="mb-7">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{view}</h1>
          <p className="mt-2 text-sm text-slate-600">
            {dashboard
              ? "A snapshot of this month’s spending and your latest expenses."
              : "View and record expenses in USD."}
          </p>
        </div>

        {dashboard && (
          <DashboardSummary
            monthlyTotal={monthlyTotalInCents(expenses, localDate().slice(0, 7))}
            count={expenses.length}
            unavailable={unavailable}
          />
        )}

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <ExpenseList
            title={dashboard ? "Recent expenses" : "All expenses"}
            expenses={dashboard ? sorted.slice(0, 5) : sorted}
            loading={loading}
            loadError={loadError}
            onRetry={retry}
            onViewAll={dashboard ? () => setView("Expenses") : undefined}
          />
          <ExpenseForm
            unavailable={unavailable}
            saving={saving}
            onAddExpense={async (input) => {
              setSaving(true);
              await addExpense(input);
            }}
          />
        </div>
      </main>
    </>
  );
}
