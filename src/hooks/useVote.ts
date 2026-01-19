import { useState, useCallback } from "react";
import type { Feedback } from "@/types/feedback";

export function useVote(initialFeedbacks: Feedback[]) {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>(initialFeedbacks);

  const vote = useCallback((id: string, delta: number) => {
    setFeedbacks((prev) =>
      prev.map((feedback) =>
        feedback.id === id
          ? { ...feedback, votes: feedback.votes + delta }
          : feedback
      )
    );
  }, []);

  const sortByVotes = useCallback((order: "asc" | "desc" = "desc") => {
    setFeedbacks((prev) =>
      [...prev].sort((a, b) =>
        order === "desc" ? b.votes - a.votes : a.votes - b.votes
      )
    );
  }, []);

  return { feedbacks, vote, sortByVotes, setFeedbacks };
}
