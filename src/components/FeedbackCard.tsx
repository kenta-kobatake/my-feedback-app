import type { Feedback } from "@/types/feedback";
import { CategoryBadge } from "./CategoryBadge";
import { StatusBadge } from "./StatusBadge";

interface FeedbackCardProps {
  feedback: Feedback;
  onVote: (id: string) => void;
}

export function FeedbackCard({ feedback, onVote }: FeedbackCardProps) {
  const formattedDate = new Date(feedback.createdAt).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-700 dark:bg-zinc-800">
      <div className="flex gap-4">
        {/* 投票セクション */}
        <div className="flex flex-col items-center gap-1">
          <button
            onClick={() => onVote(feedback.id)}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100 text-zinc-500 transition-colors hover:bg-blue-100 hover:text-blue-600 dark:bg-zinc-700 dark:text-zinc-400 dark:hover:bg-blue-900 dark:hover:text-blue-400"
            aria-label="投票する"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 15l7-7 7 7"
              />
            </svg>
          </button>
          <span className="text-lg font-bold text-zinc-700 dark:text-zinc-200">
            {feedback.votes}
          </span>
        </div>

        {/* コンテンツセクション */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            {feedback.title}
          </h3>
          {feedback.description && (
            <p className="mt-1 text-sm text-zinc-600 line-clamp-2 dark:text-zinc-400">
              {feedback.description}
            </p>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <CategoryBadge category={feedback.category} />
            <StatusBadge status={feedback.status} />
            <span className="text-xs text-zinc-500 dark:text-zinc-500">
              {formattedDate}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
