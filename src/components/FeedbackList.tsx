import type { Feedback } from "@/types/feedback";
import { FeedbackCard } from "./FeedbackCard";

interface FeedbackListProps {
  feedbacks: Feedback[];
  onVote: (id: string) => void;
}

export function FeedbackList({ feedbacks, onVote }: FeedbackListProps) {
  if (feedbacks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 py-12 dark:border-zinc-700">
        <svg
          className="h-12 w-12 text-zinc-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
        <p className="mt-4 text-lg font-medium text-zinc-600 dark:text-zinc-400">
          まだフィードバックがありません
        </p>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-500">
          最初のフィードバックを投稿してみましょう
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {feedbacks.map((feedback) => (
        <FeedbackCard
          key={feedback.id}
          feedback={feedback}
          onVote={onVote}
        />
      ))}
    </div>
  );
}
