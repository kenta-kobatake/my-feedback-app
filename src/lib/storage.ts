import type { Feedback, FeedbackInput } from "@/types/feedback";

const STORAGE_KEY = "feedbacks";

/**
 * LocalStorageからフィードバック一覧を取得
 */
export function getFeedbacks(): Feedback[] {
  if (typeof window === "undefined") return [];
  
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  
  try {
    return JSON.parse(data) as Feedback[];
  } catch {
    return [];
  }
}

/**
 * フィードバック一覧をLocalStorageに保存
 */
export function saveFeedbacks(feedbacks: Feedback[]): void {
  if (typeof window === "undefined") return;
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(feedbacks));
}

/**
 * 新しいフィードバックを追加
 */
export function addFeedback(input: FeedbackInput): Feedback {
  const feedbacks = getFeedbacks();
  
  const newFeedback: Feedback = {
    id: crypto.randomUUID(),
    title: input.title,
    description: input.description,
    category: input.category,
    status: "new",
    votes: 0,
    createdAt: new Date().toISOString(),
  };
  
  saveFeedbacks([newFeedback, ...feedbacks]);
  return newFeedback;
}

/**
 * フィードバックに投票（+1）
 */
export function voteFeedback(id: string): Feedback | null {
  const feedbacks = getFeedbacks();
  const index = feedbacks.findIndex((f) => f.id === id);
  
  if (index === -1) return null;
  
  feedbacks[index] = {
    ...feedbacks[index],
    votes: feedbacks[index].votes + 1,
  };
  
  saveFeedbacks(feedbacks);
  return feedbacks[index];
}

/**
 * LocalStorageをクリア（デバッグ用）
 */
export function clearFeedbacks(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
