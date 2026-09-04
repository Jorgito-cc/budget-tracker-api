import { Response } from "express";
import { AuthRequest } from "../middlewares/authMiddleware";
import { CreateBudget } from "../../../application/use-cases/budget/CreateBudget";
import { UpdateBudget } from "../../../application/use-cases/budget/UpdateBudget";
import { GetBudgetSummary } from "../../../application/use-cases/budget/GetBudgetSummary";
import { ListBudgets } from "../../../application/use-cases/budget/ListBudgets";
import { ListActiveBudgets } from "../../../application/use-cases/budget/ListActiveBudgets";
import { PrismaBudgetRepository } from "../../database/repositories/PrismaBudgetRepository";
import { PrismaExpenseRepository } from "../../database/repositories/PrismaExpenseRepository";

const budgetRepository = new PrismaBudgetRepository();
const expenseRepository = new PrismaExpenseRepository();
const createBudget = new CreateBudget(budgetRepository);
const updateBudget = new UpdateBudget(budgetRepository);
const getBudgetSummary = new GetBudgetSummary(
  budgetRepository,
  expenseRepository,
);
const listBudgets = new ListBudgets(budgetRepository, expenseRepository);
const listActiveBudgets = new ListActiveBudgets(
  budgetRepository,
  expenseRepository,
);

export class BudgetController {
  async create(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { name, totalAmount, startDate, endDate } = req.body;
      const userId = req.userId!;

      if (!name || !totalAmount || !startDate || !endDate) {
        res.status(400).json({ error: "All fields are required" });
        return;
      }

      const budget = await createBudget.execute(
        { name, totalAmount, startDate, endDate },
        userId,
      );

      res.status(201).json(budget);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async getAll(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.userId!;
      const budgets = await listBudgets.execute(userId);
      res.json(budgets);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAllActive(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.userId!;
      const budgets = await listActiveBudgets.execute(userId);
      res.json(budgets);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getSummary(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const summary = await getBudgetSummary.execute(id);
      res.json(summary);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  async update(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { name, totalAmount, startDate, endDate } = req.body;
      const userId = req.userId!;

      const budget = await updateBudget.execute(
        id,
        { name, totalAmount, startDate, endDate },
        userId,
      );

      res.json(budget);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async delete(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await budgetRepository.delete(id);
      res.status(204).send();
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
