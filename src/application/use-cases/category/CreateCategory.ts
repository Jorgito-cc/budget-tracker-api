import { CategoryRepository } from "../../../domain/repositories/CategoryRepository";
import { Category } from "../../../domain/entities/Category";
import { CreateCategoryDTO } from "../../dto/CategoryDTO";

export class CreateCategory {
  constructor(private categoryRepository: CategoryRepository) {}

  async execute(data: CreateCategoryDTO, userId: string): Promise<Category> {
    // Verificar si ya existe una categoría con ese nombre
    const existing = await this.categoryRepository.findByUserIdAndName(
      userId,
      data.name,
    );

    if (existing) {
      throw new Error("Category with this name already exists");
    }

    const category = Category.create(data.name, data.color, userId);

    return await this.categoryRepository.create(category);
  }
}
