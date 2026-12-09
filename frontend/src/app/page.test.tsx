import { fireEvent, render, screen, within } from "@testing-library/react";
import { createExpense } from "@/features/expenses/api";
import { describe, expect, it, vi } from "vitest";

import Home from "./page";

const expense = {
  id: 1,
  description: "Weekly groceries",
  amount: "42.50",
  category: "Food",
  occurred_on: "2026-12-01",
};

vi.mock("@/features/expenses/api", () => ({
  fetchExpenses: vi.fn().mockResolvedValue([]),
  createExpense: vi.fn().mockImplementation(async (input) => ({ id: 1, ...input })),
}));

describe("Expense workspace", () => {
  it("opens the dashboard, records an expense, and displays it in the expense table", async () => {
    sessionStorage.clear();
    render(<Home />);

    expect(screen.getByRole("heading", { name: "Sign in" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Sign in to demo" }));
    expect(screen.getByRole("heading", { name: "Dashboard" })).toBeInTheDocument();
    await screen.findByText("Your expenses will appear here once you add an entry.");

    fireEvent.change(screen.getByLabelText("Description"), {
      target: { value: expense.description },
    });
    fireEvent.change(screen.getByLabelText("Amount (USD)"), { target: { value: expense.amount } });
    fireEvent.change(screen.getByLabelText("Category"), { target: { value: expense.category } });
    fireEvent.change(screen.getByLabelText("Date"), { target: { value: expense.occurred_on } });
    fireEvent.click(screen.getByRole("button", { name: "Add expense" }));
    await screen.findByText("Expense added.");

    fireEvent.click(screen.getByRole("button", { name: "View all" }));
    const table = screen.getByRole("table");
    expect(within(table).getByText(expense.description)).toBeInTheDocument();
    expect(within(table).getByText("$42.50")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));
    expect(screen.getByRole("heading", { name: "Sign in" })).toBeInTheDocument();
  });

  it("preserves the draft when the form action fails", async () => {
    sessionStorage.setItem("finance-demo", "active");
    vi.mocked(createExpense).mockRejectedValueOnce(new Error("API unavailable"));
    render(<Home />);
    await screen.findByText("Your expenses will appear here once you add an entry.");

    const description = screen.getByLabelText("Description");
    const amount = screen.getByLabelText("Amount (USD)");
    fireEvent.change(description, { target: { value: expense.description } });
    fireEvent.change(amount, { target: { value: expense.amount } });
    fireEvent.click(screen.getByRole("button", { name: "Add expense" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Could not save the expense");
    expect(description).toHaveValue(expense.description);
    expect(amount).toHaveValue(42.5);

    fireEvent.click(screen.getByRole("button", { name: "Add expense" }));
    await screen.findByText("Expense added.");
    expect(description).toHaveValue("");
    expect(amount).toHaveValue(null);
  });
});
