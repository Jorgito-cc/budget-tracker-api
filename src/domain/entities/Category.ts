export class Category {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly color: string,
    public readonly userId: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static create(name: string, color: string, userId: string): Category {
    if (!name || name.trim().length === 0) {
      throw new Error("Category name cannot be empty");
    }

    if (!this.isValidHexColor(color)) {
      throw new Error("Invalid color format. Use hex color (e.g., #FF5733)");
    }

    return new Category(
      crypto.randomUUID(),
      name.trim(),
      color,
      userId,
      new Date(),
      new Date(),
    );
  }

  private static isValidHexColor(color: string): boolean {
    return /^#[0-9A-F]{6}$/i.test(color);
  }
}
