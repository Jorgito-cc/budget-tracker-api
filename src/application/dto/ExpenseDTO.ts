export interface CreateExpenseDTO {
  amount: number;
  date: string;
  description?: string;
  categoryId: string;
}

export interface ExpenseDTO {
  id: string;
  amount: number;
  date: string;
  description: string | null;
  categoryId: string;
  categoryName?: string;
  categoryColor?: string;
  budgetId: string;
}

export interface ExpensesByDayDTO {
  date: string;
  total: number;
  expenses: ExpenseDTO[];
}

export interface ExpensesByCategoryDTO {
  categoryId: string;
  categoryName: string;
  categoryColor: string;
  total: number;
  percentage: number;
}
