import { ExpenseRepository } from "../../../domain/repositories/ExpenseRepository";
import { CategoryRepository } from "../../../domain/repositories/CategoryRepository";
import { BudgetRepository } from "../../../domain/repositories/BudgetRepository";
import { ExpensesByCategoryDTO } from "../dto/ExpenseDTO";

export class GetExpensesByCategory {
  constructor(
    private expenseRepository: ExpenseRepository,
    private categoryRepository: CategoryRepository,
    private budgetRepository: BudgetRepository,
  ) {}

  async execute(budgetId: string): Promise<ExpensesByCategoryDTO[]> {
    const budget = await this.budgetRepository.findById(budgetId);
    if (!budget) {
      throw new Error("Budget not found");
    }

    const expenses = await this.expenseRepository.findByBudgetId(budgetId);
    const categories = await this.categoryRepository.findByUserId(
      budget.userId,
    );

    // Agrupar gastos por categoría
    const groupedExpenses = expenses.reduce(
      (acc, expense) => {
        if (!acc[expense.categoryId]) {
          acc[expense.categoryId] = 0;
        }
        acc[expense.categoryId] += expense.amount;
        return acc;
      },
      {} as Record<string, number>,
    );

    // Calcular total
    const totalExpenses = Object.values(groupedExpenses).reduce(
      (sum, amount) => sum + amount,
      0,
    );

    // Mapear a DTO
    const result: ExpensesByCategoryDTO[] = [];

    for (const [categoryId, total] of Object.entries(groupedExpenses)) {
      const category = categories.find((c) => c.id === categoryId);
      if (category) {
        result.push({
          categoryId,
          categoryName: category.name,
          categoryColor: category.color,
          total,
          percentage: totalExpenses > 0 ? (total / totalExpenses) * 100 : 0,
        });
      }
    }

    return result.sort((a, b) => b.total - a.total);
  }
}
