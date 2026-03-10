import { Expense } from "../entities/Expense";

export interface ExpenseRepository {
  findById(id: string): Promise<Expense | null>;
  findByBudgetId(budgetId: string): Promise<Expense[]>;
  findByBudgetIdAndDateRange(
    budgetId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<Expense[]>;
  findByCategoryId(categoryId: string): Promise<Expense[]>;
  create(expense: Expense): Promise<Expense>;
  update(id: string, data: Partial<Expense>): Promise<Expense>;
  delete(id: string): Promise<void>;
  getTotalByBudgetId(budgetId: string): Promise<number>;
  getTotalByCategoryId(categoryId: string): Promise<number>;
}
