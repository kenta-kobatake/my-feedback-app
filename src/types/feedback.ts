export type Category = "feature" | "bug" | "improvement" | "other";
export type Status = "new" | "under_review" | "completed";

export interface Feedback {
  id: string;
  title: string;
  description: string;
  category: Category;
  status: Status;
  votes: number;
  createdAt: string; // ISO string for localStorage compatibility
}

export interface FeedbackInput {
  title: string;
  description: string;
  category: Category;
}
