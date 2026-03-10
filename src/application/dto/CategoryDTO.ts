export interface CreateCategoryDTO {
  name: string;
  color: string;
}

export interface UpdateCategoryDTO {
  name?: string;
  color?: string;
}

export interface CategoryDTO {
  id: string;
  name: string;
  color: string;
  totalExpenses?: number;
}
