import { CategoryRepository } from "../../../domain/repositories/CategoryRepository";
import { ExpenseRepository } from "../../../domain/repositories/ExpenseRepository";
import { CategoryDTO } from "../dto/CategoryDTO";

export class ListCategories {
  constructor(
    private categoryRepository: CategoryRepository,
    private expenseRepository: ExpenseRepository,
  ) {}

  async execute(userId: string): Promise<CategoryDTO[]> {
    const categories = await this.categoryRepository.findByUserId(userId);

    const categoriesWithExpenses = await Promise.all(
      categories.map(async (category) => {
        const totalExpenses = await this.expenseRepository.getTotalByCategoryId(
          category.id,
        );

        return {
          id: category.id,
          name: category.name,
          color: category.color,
          totalExpenses,
        };
      }),
    );

    return categoriesWithExpenses;
  }
}
