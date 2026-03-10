export interface CreateBudgetDTO {
  name: string;
  totalAmount: number;
  startDate: string;
  endDate: string;
}

export interface UpdateBudgetDTO {
  name?: string;
  totalAmount?: number;
  startDate?: string;
  endDate?: string;
}

export interface BudgetSummaryDTO {
  id: string;
  name: string;
  totalAmount: number;
  startDate: string;
  endDate: string;
  totalExpenses: number;
  remainingAmount: number;
  isActive: boolean;
}
