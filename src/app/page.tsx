import { FeedbackBoard } from "@/components/FeedbackBoard";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* ヘッダー */}
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Simple Feedback Board
          </h1>
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
            みんなの声を集めて、より良いプロダクトを作りましょう
          </p>
        </header>

        {/* メインコンテンツ */}
        <main>
          <FeedbackBoard />
        </main>

        {/* フッター */}
        <footer className="mt-12 border-t border-zinc-200 pt-6 text-center dark:border-zinc-800">
          <p className="text-sm text-zinc-500 dark:text-zinc-500">
            © 2026 Simple Feedback Board
          </p>
        </footer>
      </div>
    </div>
  );
}
