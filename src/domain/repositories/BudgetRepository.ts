import { Budget } from "../entities/Budget";

export interface BudgetRepository {
  findById(id: string): Promise<Budget | null>;
  findByUserId(userId: string): Promise<Budget[]>;
  findActiveBudgetsByUserId(userId: string): Promise<Budget[]>;
  findByUserIdAndName(userId: string, name: string): Promise<Budget | null>;
  create(budget: Budget): Promise<Budget>;
  update(id: string, data: Partial<Budget>): Promise<Budget>;
  delete(id: string): Promise<void>;
}
