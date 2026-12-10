import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createExpense } from "@/features/expenses/api";
import { localDate } from "@/features/expenses/expense-utils";
import { describe, expect, it, vi } from "vitest";

import Home from "./page";

const expense = {
  id: 1,
  description: "Weekly groceries",
  amount: "42.50",
  category: "Food",
  occurred_on: localDate(),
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

    expect(screen.queryByRole("button", { name: "New expense" })).not.toBeInTheDocument();
    const navigation = screen.getByRole("navigation", { name: "Workspace" });
    expect(within(navigation).queryByText("Expenses")).not.toBeInTheDocument();
    fireEvent.click(within(navigation).getByRole("button", { name: "Expenses" }));
    expect(within(navigation).getByText("Expenses")).toBeVisible();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "New expense" }));
    expect(screen.getByRole("dialog", { name: "Add expense" })).toBeVisible();

    fireEvent.change(screen.getByLabelText("Description"), {
      target: { value: expense.description },
    });
    fireEvent.change(screen.getByLabelText("Amount (USD)"), { target: { value: expense.amount } });
    fireEvent.change(screen.getByLabelText("Category"), { target: { value: expense.category } });
    fireEvent.change(screen.getByLabelText("Date"), { target: { value: expense.occurred_on } });
    fireEvent.click(screen.getByRole("button", { name: "Add expense" }));
    await screen.findByText("Expense added.");

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    const newExpense = screen.getByRole("button", { name: "New expense" });
    fireEvent.click(newExpense);
    fireEvent.keyDown(screen.getByLabelText("Description"), { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(newExpense).toHaveFocus());
    const table = screen.getByRole("table");
    expect(within(table).getByText(expense.description)).toBeInTheDocument();
    expect(within(table).getByText("$42.50")).toBeInTheDocument();

    fireEvent.click(within(navigation).getByRole("button", { name: "Dashboard" }));
    const dayTable = screen.getByRole("table", { name: /Daily expenses for/ });
    expect(within(dayTable).getByTitle("$42.50")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Previous month" }));
    expect(within(dayTable).queryByTitle("$42.50")).not.toBeInTheDocument();
    fireEvent.click(within(navigation).getByRole("button", { name: "Collapse navigation" }));
    expect(within(navigation).queryByText("Dashboard")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));
    expect(screen.getByRole("heading", { name: "Sign in" })).toBeInTheDocument();
  });

  it("preserves the draft when the form action fails", async () => {
    sessionStorage.setItem("finance-demo", "active");
    vi.mocked(createExpense).mockRejectedValueOnce(new Error("API unavailable"));
    render(<Home />);
    await screen.findByText("Your expenses will appear here once you add an entry.");

    fireEvent.click(screen.getByRole("button", { name: "View all" }));
    fireEvent.click(screen.getByRole("button", { name: "New expense" }));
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
