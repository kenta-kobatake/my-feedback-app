import type { Category, Status } from "@/types/feedback";

export const CATEGORY_LABELS: Record<Category, string> = {
  feature: "機能リクエスト",
  bug: "バグ報告",
  improvement: "改善提案",
  other: "その他",
};

export const CATEGORY_COLORS: Record<Category, string> = {
  feature: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  bug: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  improvement: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  other: "bg-zinc-100 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-200",
};

export const STATUS_LABELS: Record<Status, string> = {
  new: "新規",
  under_review: "検討中",
  completed: "完了",
};

export const STATUS_COLORS: Record<Status, string> = {
  new: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  under_review: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};
