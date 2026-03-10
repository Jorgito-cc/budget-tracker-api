import { Response } from "express";
import { AuthRequest } from "../middlewares/authMiddleware";
import { RegisterExpense } from "../../../application/use-cases/expense/RegisterExpense";
import { GetExpensesByCategory } from "../../../application/use-cases/expense/GetExpensesByCategory";
import { GetExpensesByPeriod } from "../../../application/use-cases/expense/GetExpensesByPeriod";
import { PrismaExpenseRepository } from "../../database/repositories/PrismaExpenseRepository";
import { PrismaBudgetRepository } from "../../database/repositories/PrismaBudgetRepository";
import { PrismaCategoryRepository } from "../../database/repositories/PrismaCategoryRepository";

const expenseRepository = new PrismaExpenseRepository();
const budgetRepository = new PrismaBudgetRepository();
const categoryRepository = new PrismaCategoryRepository();

const registerExpense = new RegisterExpense(
  expenseRepository,
  budgetRepository,
  categoryRepository,
);
const getExpensesByCategory = new GetExpensesByCategory(
  expenseRepository,
  categoryRepository,
  budgetRepository,
);
const getExpensesByPeriod = new GetExpensesByPeriod(
  expenseRepository,
  categoryRepository,
);

export class ExpenseController {
  async create(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { amount, date, description, categoryId, budgetId } = req.body;

      if (!amount || !date || !categoryId || !budgetId) {
        res.status(400).json({ error: "Required fields are missing" });
        return;
      }

      const expense = await registerExpense.execute(
        { amount, date, description, categoryId },
        budgetId,
      );

      res.status(201).json(expense);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async getByBudget(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { budgetId } = req.params;
      const expenses = await expenseRepository.findByBudgetId(budgetId);
      res.json(expenses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getByCategory(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { budgetId } = req.params;
      const result = await getExpensesByCategory.execute(budgetId);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getByPeriod(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { budgetId } = req.params;
      const { startDate, endDate } = req.query;

      if (!startDate || !endDate) {
        res.status(400).json({ error: "Start date and end date are required" });
        return;
      }

      const result = await getExpensesByPeriod.execute(
        budgetId,
        new Date(startDate as string),
        new Date(endDate as string),
      );

      res.json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async delete(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await expenseRepository.delete(id);
      res.status(204).send();
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
