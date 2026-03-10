export class Expense {
  constructor(
    public readonly id: string,
    public readonly amount: number,
    public readonly date: Date,
    public readonly description: string | null,
    public readonly categoryId: string,
    public readonly budgetId: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static create(
    amount: number,
    date: Date,
    categoryId: string,
    budgetId: string,
    description?: string,
  ): Expense {
    if (amount <= 0) {
      throw new Error("Expense amount must be greater than zero");
    }

    if (date > new Date()) {
      throw new Error("Expense date cannot be in the future");
    }

    return new Expense(
      crypto.randomUUID(),
      amount,
      date,
      description || null,
      categoryId,
      budgetId,
      new Date(),
      new Date(),
    );
  }
}
