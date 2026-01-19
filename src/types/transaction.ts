export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  user_id: string;
  amount: number;
  type: TransactionType;
  category_id: string | null;
  description: string | null;
  date: string; // ISO date string (YYYY-MM-DD)
  created_at: string; // ISO timestamp
}

export interface TransactionInput {
  amount: number;
  type: TransactionType;
  category_id?: string;
  description?: string;
  date: string;
}
