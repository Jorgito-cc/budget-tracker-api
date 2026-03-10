import { ExpenseRepository } from "../../../domain/repositories/ExpenseRepository";
import { BudgetRepository } from "../../../domain/repositories/BudgetRepository";
import { CategoryRepository } from "../../../domain/repositories/CategoryRepository";
import { Expense } from "../../../domain/entities/Expense";
import { CreateExpenseDTO } from "../dto/ExpenseDTO";

export class RegisterExpense {
  constructor(
    private expenseRepository: ExpenseRepository,
    private budgetRepository: BudgetRepository,
    private categoryRepository: CategoryRepository,
  ) {}

  async execute(data: CreateExpenseDTO, budgetId: string): Promise<Expense> {
    // Verificar que el presupuesto existe
    const budget = await this.budgetRepository.findById(budgetId);
    if (!budget) {
      throw new Error("Budget not found");
    }

    // Verificar que la categoría existe
    const category = await this.categoryRepository.findById(data.categoryId);
    if (!category) {
      throw new Error("Category not found");
    }

    // Crear el gasto
    const expense = Expense.create(
      data.amount,
      new Date(data.date),
      data.categoryId,
      budgetId,
      data.description,
    );

    return await this.expenseRepository.create(expense);
  }
}
