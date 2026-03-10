import { CategoryRepository } from "../../../domain/repositories/CategoryRepository";
import { Category } from "../../../domain/entities/Category";
import { UpdateCategoryDTO } from "../../dto/CategoryDTO";

export class UpdateCategory {
  constructor(private categoryRepository: CategoryRepository) {}

  async execute(
    id: string,
    data: UpdateCategoryDTO,
    userId: string,
  ): Promise<Category> {
    // Verificar que la categoría existe y pertenece al usuario
    const category = await this.categoryRepository.findById(id);

    if (!category) {
      throw new Error("Category not found");
    }

    if (category.userId !== userId) {
      throw new Error("Unauthorized");
    }

    // Si está cambiando el nombre, verificar que no exista otra con ese nombre
    if (data.name && data.name !== category.name) {
      const existing = await this.categoryRepository.findByUserIdAndName(
        userId,
        data.name,
      );

      if (existing) {
        throw new Error("Category with this name already exists");
      }
    }

    return await this.categoryRepository.update(id, data);
  }
}
