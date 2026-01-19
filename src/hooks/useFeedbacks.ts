"use client";

import { useState, useEffect, useCallback } from "react";
import type { Feedback, FeedbackInput } from "@/types/feedback";
import {
  getFeedbacks,
  saveFeedbacks,
  addFeedback as addFeedbackToStorage,
  voteFeedback as voteFeedbackInStorage,
} from "@/lib/storage";

export function useFeedbacks() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 初期ロード
  useEffect(() => {
    const stored = getFeedbacks();
    setFeedbacks(stored);
    setIsLoading(false);
  }, []);

  // フィードバック追加
  const addFeedback = useCallback((input: FeedbackInput) => {
    const newFeedback = addFeedbackToStorage(input);
    setFeedbacks((prev) => [newFeedback, ...prev]);
    return newFeedback;
  }, []);

  // 投票
  const vote = useCallback((id: string) => {
    const updated = voteFeedbackInStorage(id);
    if (updated) {
      setFeedbacks((prev) =>
        prev.map((f) => (f.id === id ? updated : f))
      );
    }
  }, []);

  // 投票数でソート
  const sortByVotes = useCallback(() => {
    setFeedbacks((prev) => {
      const sorted = [...prev].sort((a, b) => b.votes - a.votes);
      saveFeedbacks(sorted);
      return sorted;
    });
  }, []);

  // 日付でソート（新しい順）
  const sortByDate = useCallback(() => {
    setFeedbacks((prev) => {
      const sorted = [...prev].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      saveFeedbacks(sorted);
      return sorted;
    });
  }, []);

  return {
    feedbacks,
    isLoading,
    addFeedback,
    vote,
    sortByVotes,
    sortByDate,
  };
}
