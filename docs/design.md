# 基本設計書

## 技術スタック
- **フレームワーク**: Next.js 16 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS v4
- **状態管理**: React Hooks
- **データ永続化**: LocalStorage（MVP）
- **バックエンド/DB**: Supabase（Phase 2予定）

---

## データ構造

### Feedback型
```typescript
interface Feedback {
  id: string;
  title: string;
  description: string;
  category: Category;
  status: Status;
  votes: number;
  createdAt: Date;
}

type Category = "feature" | "bug" | "improvement" | "other";
type Status = "new" | "under_review" | "completed";
```

### 定数定義
```typescript
// カテゴリラベル
const CATEGORY_LABELS: Record<Category, string> = {
  feature: "機能リクエスト",
  bug: "バグ報告",
  improvement: "改善提案",
  other: "その他",
};

// ステータスラベル
const STATUS_LABELS: Record<Status, string> = {
  new: "新規",
  under_review: "検討中",
  completed: "完了",
};
```

---

## コンポーネント設計

### ページ構成
| パス | 説明 |
|------|------|
| `/` | フィードバック一覧画面 |

### コンポーネント階層
```
page.tsx (Server Component)
└── FeedbackBoard.tsx (Client Component)
    ├── FeedbackForm.tsx      -- 新規投稿フォーム
    └── FeedbackList.tsx      -- フィードバック一覧
        └── FeedbackCard.tsx  -- 個別カード
            ├── CategoryBadge.tsx
            ├── StatusBadge.tsx
            └── VoteButton.tsx
```

### コンポーネント詳細

#### FeedbackBoard（クライアントコンポーネント）
- LocalStorageからデータを読み込み
- 投稿・投票のハンドリング
- 状態管理の中心

#### FeedbackForm
- タイトル入力（必須）
- 説明文入力（任意）
- カテゴリ選択（必須）
- 送信ボタン

#### FeedbackCard
- 投票ボタンと投票数
- タイトル・説明文
- カテゴリバッジ
- ステータスバッジ
- 作成日時

---

## データフロー

### 投稿フロー
```
1. ユーザーがフォームに入力
2. 送信ボタンクリック
3. 新しいFeedbackオブジェクト作成（status: "new"）
4. LocalStorageに保存
5. 一覧を再レンダリング
```

### 投票フロー
```
1. ユーザーが投票ボタンをクリック
2. 対象フィードバックのvotesを+1
3. LocalStorageを更新
4. UIを即座に更新（オプティミスティックUI）
```

---

## LocalStorage設計

### キー
```
feedbacks: Feedback[]
```

### 操作関数
```typescript
// src/lib/storage.ts

export function getFeedbacks(): Feedback[];
export function saveFeedbacks(feedbacks: Feedback[]): void;
export function addFeedback(feedback: FeedbackInput): Feedback;
export function voteFeedback(id: string): void;
```

---

## ディレクトリ構造
```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   │   └── Button.tsx
│   ├── FeedbackBoard.tsx    -- メインクライアントコンポーネント
│   ├── FeedbackCard.tsx
│   ├── FeedbackForm.tsx
│   ├── FeedbackList.tsx
│   ├── CategoryBadge.tsx
│   └── StatusBadge.tsx
├── hooks/
│   └── useFeedbacks.ts      -- LocalStorage連携フック
├── lib/
│   ├── constants.ts         -- カテゴリ・ステータス定数
│   └── storage.ts           -- LocalStorage操作
└── types/
    ├── feedback.ts
    └── index.ts
```
