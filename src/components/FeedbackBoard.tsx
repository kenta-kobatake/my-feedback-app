"use client";

import { useFeedbacks } from "@/hooks/useFeedbacks";
import { FeedbackForm } from "./FeedbackForm";
import { FeedbackList } from "./FeedbackList";

export function FeedbackBoard() {
  const { feedbacks, isLoading, addFeedback, vote, sortByVotes, sortByDate } =
    useFeedbacks();

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {/* 左側: 投稿フォーム */}
      <div className="lg:col-span-1">
        <div className="sticky top-8">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
            <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              フィードバックを投稿
            </h2>
            <FeedbackForm onSubmit={addFeedback} />
          </div>
        </div>
      </div>

      {/* 右側: フィードバック一覧 */}
      <div className="lg:col-span-2">
        {/* ソートボタン */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            フィードバック一覧
            <span className="ml-2 text-sm font-normal text-zinc-500">
              ({feedbacks.length}件)
            </span>
          </h2>
          <div className="flex gap-2">
            <button
              onClick={sortByVotes}
              className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              aria-label="投票数でソート"
            >
              投票数順
            </button>
            <button
              onClick={sortByDate}
              className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              aria-label="日付でソート"
            >
              新しい順
            </button>
          </div>
        </div>

        {/* 一覧表示 */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          </div>
        ) : (
          <FeedbackList feedbacks={feedbacks} onVote={vote} />
        )}
      </div>
    </div>
  );
}
