import { BudgetRepository } from "../../../domain/repositories/BudgetRepository";
import { Budget } from "../../../domain/entities/Budget";
import { UpdateBudgetDTO } from "../../dto/BudgetDTO";

export class UpdateBudget {
  constructor(private budgetRepository: BudgetRepository) {}

  async execute(
    id: string,
    data: UpdateBudgetDTO,
    userId: string,
  ): Promise<Budget> {
    // Verificar que el presupuesto existe y pertenece al usuario
    const budget = await this.budgetRepository.findById(id);

    if (!budget) {
      throw new Error("Budget not found");
    }

    if (budget.userId !== userId) {
      throw new Error("Unauthorized");
    }

    // Si está cambiando el nombre, verificar que no exista otro con ese nombre
    if (data.name && data.name !== budget.name) {
      const existing = await this.budgetRepository.findByUserIdAndName(
        userId,
        data.name,
      );

      if (existing) {
        throw new Error("Budget with this name already exists");
      }
    }

    // Validaciones de fechas si se están actualizando
    if (data.startDate && data.endDate) {
      const startDate = new Date(data.startDate);
      const endDate = new Date(data.endDate);
      if (startDate >= endDate) {
        throw new Error("Start date must be before end date");
      }
    }

    // Validación de monto
    if (data.totalAmount !== undefined && data.totalAmount <= 0) {
      throw new Error("Budget amount must be greater than zero");
    }

    return await this.budgetRepository.update(id, {
      name: data.name,
      totalAmount: data.totalAmount,
      startDate: data.startDate ? new Date(data.startDate) : undefined,
      endDate: data.endDate ? new Date(data.endDate) : undefined,
    });
  }
}
