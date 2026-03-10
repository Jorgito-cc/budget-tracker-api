import { BudgetRepository } from "../../../domain/repositories/BudgetRepository";
import { Budget } from "../../../domain/entities/Budget";
import { prisma } from "../prisma/client";

export class PrismaBudgetRepository implements BudgetRepository {
  async findById(id: string): Promise<Budget | null> {
    const budget = await prisma.budget.findUnique({ where: { id } });
    return budget ? this.toDomain(budget) : null;
  }

  async findByUserId(userId: string): Promise<Budget[]> {
    const budgets = await prisma.budget.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
    return budgets.map((b) => this.toDomain(b));
  }

  async findActiveBudgetsByUserId(userId: string): Promise<Budget[]> {
    const now = new Date();
    const budgets = await prisma.budget.findMany({
      where: {
        userId,
        startDate: { lte: now },
        endDate: { gte: now },
      },
      orderBy: { createdAt: "desc" },
    });
    return budgets.map((b) => this.toDomain(b));
  }

  async findByUserIdAndName(
    userId: string,
    name: string,
  ): Promise<Budget | null> {
    const budget = await prisma.budget.findUnique({
      where: {
        userId_name: {
          userId,
          name,
        },
      },
    });
    return budget ? this.toDomain(budget) : null;
  }

  async create(budget: Budget): Promise<Budget> {
    const created = await prisma.budget.create({
      data: {
        id: budget.id,
        name: budget.name,
        totalAmount: budget.totalAmount,
        startDate: budget.startDate,
        endDate: budget.endDate,
        userId: budget.userId,
      },
    });
    return this.toDomain(created);
  }

  async update(id: string, data: Partial<Budget>): Promise<Budget> {
    const updated = await prisma.budget.update({
      where: { id },
      data: {
        name: data.name,
        totalAmount: data.totalAmount,
        startDate: data.startDate,
        endDate: data.endDate,
      },
    });
    return this.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await prisma.budget.delete({ where: { id } });
  }

  private toDomain(budget: any): Budget {
    return new Budget(
      budget.id,
      budget.name,
      Number(budget.totalAmount),
      budget.startDate,
      budget.endDate,
      budget.userId,
      budget.createdAt,
      budget.updatedAt,
    );
  }
}
