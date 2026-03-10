import { BudgetRepository } from "../../../domain/repositories/BudgetRepository";
import { Budget } from "../../../domain/entities/Budget";
import { CreateBudgetDTO } from "../../dto/BudgetDTO";

export class CreateBudget {
  constructor(private budgetRepository: BudgetRepository) {}

  async execute(data: CreateBudgetDTO, userId: string): Promise<Budget> {
    // Verificar si ya existe un presupuesto con ese nombre
    const existing = await this.budgetRepository.findByUserIdAndName(
      userId,
      data.name,
    );

    if (existing) {
      throw new Error("Budget with this name already exists");
    }

    const startDate = new Date(data.startDate);
    const endDate = new Date(data.endDate);

    const budget = Budget.create(
      data.name,
      data.totalAmount,
      startDate,
      endDate,
      userId,
    );

    return await this.budgetRepository.create(budget);
  }
}
