import { CategoryRepository } from "../../../domain/repositories/CategoryRepository";
import { Category } from "../../../domain/entities/Category";
import { prisma } from "../prisma/client";

export class PrismaCategoryRepository implements CategoryRepository {
  async findById(id: string): Promise<Category | null> {
    const category = await prisma.category.findUnique({ where: { id } });
    return category ? this.toDomain(category) : null;
  }

  async findByUserId(userId: string): Promise<Category[]> {
    const categories = await prisma.category.findMany({
      where: { userId },
      orderBy: { name: "asc" },
    });
    return categories.map((c) => this.toDomain(c));
  }

  async findByUserIdAndName(
    userId: string,
    name: string,
  ): Promise<Category | null> {
    const category = await prisma.category.findUnique({
      where: {
        userId_name: {
          userId,
          name,
        },
      },
    });
    return category ? this.toDomain(category) : null;
  }

  async create(category: Category): Promise<Category> {
    const created = await prisma.category.create({
      data: {
        id: category.id,
        name: category.name,
        color: category.color,
        userId: category.userId,
      },
    });
    return this.toDomain(created);
  }

  async update(id: string, data: Partial<Category>): Promise<Category> {
    const updated = await prisma.category.update({
      where: { id },
      data: {
        name: data.name,
        color: data.color,
      },
    });
    return this.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await prisma.category.delete({ where: { id } });
  }

  private toDomain(category: any): Category {
    return new Category(
      category.id,
      category.name,
      category.color,
      category.userId,
      category.createdAt,
      category.updatedAt,
    );
  }
}
