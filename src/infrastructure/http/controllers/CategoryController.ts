import { Response } from "express";
import { AuthRequest } from "../middlewares/authMiddleware";
import { CreateCategory } from "../../../application/use-cases/category/CreateCategory";
import { UpdateCategory } from "../../../application/use-cases/category/UpdateCategory";
import { ListCategories } from "../../../application/use-cases/category/ListCategories";
import { PrismaCategoryRepository } from "../../database/repositories/PrismaCategoryRepository";
import { PrismaExpenseRepository } from "../../database/repositories/PrismaExpenseRepository";

const categoryRepository = new PrismaCategoryRepository();
const expenseRepository = new PrismaExpenseRepository();
const createCategory = new CreateCategory(categoryRepository);
const updateCategory = new UpdateCategory(categoryRepository);
const listCategories = new ListCategories(
  categoryRepository,
  expenseRepository,
);

export class CategoryController {
  async create(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { name, color } = req.body;
      const userId = req.userId!;

      if (!name || !color) {
        res.status(400).json({ error: "Name and color are required" });
        return;
      }

      const category = await createCategory.execute({ name, color }, userId);

      res.status(201).json(category);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async getAll(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.userId!;
      const categories = await listCategories.execute(userId);
      res.json(categories);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async delete(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await categoryRepository.delete(id);
      res.status(204).send();
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async update(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { name, color } = req.body;
      const userId = req.userId!;

      const category = await updateCategory.execute(
        id,
        { name, color },
        userId,
      );

      res.json(category);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
