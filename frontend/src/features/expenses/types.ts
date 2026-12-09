export type ExpenseInput = {
  description: string;
  amount: string;
  category: string;
  occurred_on: string;
};

export type Expense = ExpenseInput & { id: number };
