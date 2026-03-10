import { ExpenseRepository } from "../../../domain/repositories/ExpenseRepository";
import { CategoryRepository } from "../../../domain/repositories/CategoryRepository";
import { ExpensesByDayDTO } from "../dto/ExpenseDTO";

export class GetExpensesByPeriod {
  constructor(
    private expenseRepository: ExpenseRepository,
    private categoryRepository: CategoryRepository,
  ) {}

  async execute(
    budgetId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<ExpensesByDayDTO[]> {
    const expenses = await this.expenseRepository.findByBudgetIdAndDateRange(
      budgetId,
      startDate,
      endDate,
    );

    const categories = await this.categoryRepository.findByUserId(budgetId);

    // Agrupar gastos por día
    const groupedByDay = expenses.reduce(
      (acc, expense) => {
        const dateKey = expense.date.toISOString().split("T")[0];
        if (!acc[dateKey]) {
          acc[dateKey] = [];
        }
        acc[dateKey].push(expense);
        return acc;
      },
      {} as Record<string, typeof expenses>,
    );

    // Mapear a DTO
    const result: ExpensesByDayDTO[] = Object.entries(groupedByDay).map(
      ([date, dayExpenses]) => {
        const total = dayExpenses.reduce((sum, e) => sum + e.amount, 0);

        return {
          date,
          total,
          expenses: dayExpenses.map((e) => {
            const category = categories.find((c) => c.id === e.categoryId);
            return {
              id: e.id,
              amount: e.amount,
              date: e.date.toISOString(),
              description: e.description,
              categoryId: e.categoryId,
              categoryName: category?.name,
              categoryColor: category?.color,
              budgetId: e.budgetId,
            };
          }),
        };
      },
    );

    return result.sort((a, b) => a.date.localeCompare(b.date));
  }
}
