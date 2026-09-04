import { BudgetRepository } from "../../../domain/repositories/BudgetRepository";
import { ExpenseRepository } from "../../../domain/repositories/ExpenseRepository";
import { BudgetSummaryDTO } from "../../dto/BudgetDTO";

export class ListActiveBudgets {
  constructor(
    private budgetRepository: BudgetRepository,
    private expenseRepository: ExpenseRepository,
  ) {}

  async execute(userId: string): Promise<BudgetSummaryDTO[]> {
    const budgets =
      await this.budgetRepository.findActiveBudgetsByUserId(userId);

    return Promise.all(
      budgets.map(async (budget) => {
        const totalExpenses = await this.expenseRepository.getTotalByBudgetId(
          budget.id,
        );
        const remainingAmount = budget.getRemainingAmount(totalExpenses);

        return {
          id: budget.id,
          name: budget.name,
          totalAmount: budget.totalAmount,
          startDate: budget.startDate.toISOString(),
          endDate: budget.endDate.toISOString(),
          totalExpenses,
          remainingAmount,
          isActive: true,
        };
      }),
    );
  }
}
