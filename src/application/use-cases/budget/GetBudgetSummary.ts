import { BudgetRepository } from "../../../domain/repositories/BudgetRepository";
import { ExpenseRepository } from "../../../domain/repositories/ExpenseRepository";
import { BudgetSummaryDTO } from "../dto/BudgetDTO";

export class GetBudgetSummary {
  constructor(
    private budgetRepository: BudgetRepository,
    private expenseRepository: ExpenseRepository,
  ) {}

  async execute(budgetId: string): Promise<BudgetSummaryDTO> {
    const budget = await this.budgetRepository.findById(budgetId);
    if (!budget) {
      throw new Error("Budget not found");
    }

    const totalExpenses =
      await this.expenseRepository.getTotalByBudgetId(budgetId);
    const remainingAmount = budget.getRemainingAmount(totalExpenses);

    return {
      id: budget.id,
      name: budget.name,
      totalAmount: budget.totalAmount,
      startDate: budget.startDate.toISOString(),
      endDate: budget.endDate.toISOString(),
      totalExpenses,
      remainingAmount,
      isActive: budget.isActive(),
    };
  }
}
