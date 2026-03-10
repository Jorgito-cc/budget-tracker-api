export class Budget {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly totalAmount: number,
    public readonly startDate: Date,
    public readonly endDate: Date,
    public readonly userId: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static create(
    name: string,
    totalAmount: number,
    startDate: Date,
    endDate: Date,
    userId: string,
  ): Budget {
    if (!name || name.trim().length === 0) {
      throw new Error("Budget name is required");
    }

    if (totalAmount <= 0) {
      throw new Error("Budget amount must be greater than zero");
    }

    if (startDate >= endDate) {
      throw new Error("Start date must be before end date");
    }

    return new Budget(
      crypto.randomUUID(),
      name.trim(),
      totalAmount,
      startDate,
      endDate,
      userId,
      new Date(),
      new Date(),
    );
  }

  isActive(): boolean {
    const now = new Date();
    return now >= this.startDate && now <= this.endDate;
  }

  getRemainingAmount(totalExpenses: number): number {
    return this.totalAmount - totalExpenses;
  }
}
