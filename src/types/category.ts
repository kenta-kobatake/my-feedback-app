export type CategoryType = "income" | "expense";

export interface CategoryEntity {
  id: string;
  user_id: string;
  name: string;
  type: CategoryType;
  color: string;
  icon: string | null;
  created_at: string;
}

export interface CategoryInput {
  name: string;
  type: CategoryType;
  color?: string;
  icon?: string;
}
