import { ExpenseRepository } from "../../../domain/repositories/ExpenseRepository";
import { Expense } from "../../../domain/entities/Expense";
import { prisma } from "../prisma/client";

export class PrismaExpenseRepository implements ExpenseRepository {
  async findById(id: string): Promise<Expense | null> {
    const expense = await prisma.expense.findUnique({ where: { id } });
    return expense ? this.toDomain(expense) : null;
  }

  async findByBudgetId(budgetId: string): Promise<Expense[]> {
    const expenses = await prisma.expense.findMany({
      where: { budgetId },
      orderBy: { date: "desc" },
    });
    return expenses.map((e) => this.toDomain(e));
  }

  async findByBudgetIdAndDateRange(
    budgetId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<Expense[]> {
    const expenses = await prisma.expense.findMany({
      where: {
        budgetId,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      orderBy: { date: "asc" },
    });
    return expenses.map((e) => this.toDomain(e));
  }

  async findByCategoryId(categoryId: string): Promise<Expense[]> {
    const expenses = await prisma.expense.findMany({
      where: { categoryId },
      orderBy: { date: "desc" },
    });
    return expenses.map((e) => this.toDomain(e));
  }

  async create(expense: Expense): Promise<Expense> {
    const created = await prisma.expense.create({
      data: {
        id: expense.id,
        amount: expense.amount,
        date: expense.date,
        description: expense.description,
        categoryId: expense.categoryId,
        budgetId: expense.budgetId,
      },
    });
    return this.toDomain(created);
  }

  async update(id: string, data: Partial<Expense>): Promise<Expense> {
    const updated = await prisma.expense.update({
      where: { id },
      data: {
        amount: data.amount,
        date: data.date,
        description: data.description,
        categoryId: data.categoryId,
      },
    });
    return this.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await prisma.expense.delete({ where: { id } });
  }

  async getTotalByBudgetId(budgetId: string): Promise<number> {
    const result = await prisma.expense.aggregate({
      where: { budgetId },
      _sum: { amount: true },
    });
    return Number(result._sum.amount) || 0;
  }

  async getTotalByCategoryId(categoryId: string): Promise<number> {
    const result = await prisma.expense.aggregate({
      where: { categoryId },
      _sum: { amount: true },
    });
    return Number(result._sum.amount) || 0;
  }

  private toDomain(expense: any): Expense {
    return new Expense(
      expense.id,
      Number(expense.amount),
      expense.date,
      expense.description,
      expense.categoryId,
      expense.budgetId,
      expense.createdAt,
      expense.updatedAt,
    );
  }
}
