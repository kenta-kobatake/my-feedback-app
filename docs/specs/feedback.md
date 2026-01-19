# フィードバック機能

## 概要
ユーザーがフィードバック（機能リクエスト、バグ報告など）を投稿・閲覧できる機能。

## ユースケース
- ユーザーがフィードバックを投稿する
- ユーザーがフィードバック一覧を閲覧する
- カテゴリ・ステータス・投票数を確認する

## 制約事項（MVP）
- 投稿後の編集・削除は不可
- 認証なし（匿名投稿）
- データはLocalStorageに保存

---

## 画面仕様

### フィードバック一覧画面 (`/`)
- **ヘッダー**: アプリタイトル「Simple Feedback Board」
- **投稿フォーム**: FeedbackForm
- **一覧**: FeedbackCardのリスト

### FeedbackCard
| 要素 | 説明 |
|------|------|
| 投票ボタン | ▲ボタンとカウント表示 |
| タイトル | フィードバックのタイトル |
| 説明文 | 詳細（truncate表示） |
| カテゴリバッジ | 色分けされたバッジ |
| ステータスバッジ | 新規/検討中/完了 |
| 投稿日時 | 相対時間 or 日付 |

### FeedbackForm
| フィールド | 必須 | 説明 |
|-----------|------|------|
| タイトル | ✅ | 1〜100文字 |
| 詳細 | - | 最大1000文字 |
| カテゴリ | ✅ | ドロップダウン選択 |

---

## データ仕様

### Feedback型
```typescript
interface Feedback {
  id: string;          // UUID
  title: string;       // タイトル（必須）
  description: string; // 説明文（任意）
  category: Category;  // カテゴリ
  status: Status;      // ステータス
  votes: number;       // 投票数（デフォルト: 0）
  createdAt: Date;     // 作成日時
}

type Category = "feature" | "bug" | "improvement" | "other";
type Status = "new" | "under_review" | "completed";
```

### FeedbackInput型（投稿時）
```typescript
interface FeedbackInput {
  title: string;
  description: string;
  category: Category;
}
```

---

## LocalStorage仕様

### キー
```
feedbacks
```

### 値の形式
```json
[
  {
    "id": "uuid-xxx",
    "title": "ダークモードが欲しい",
    "description": "目が疲れるので...",
    "category": "feature",
    "status": "new",
    "votes": 5,
    "createdAt": "2026-01-19T10:00:00Z"
  }
]
```

### 操作関数
```typescript
// src/lib/storage.ts

const STORAGE_KEY = "feedbacks";

export function getFeedbacks(): Feedback[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveFeedbacks(feedbacks: Feedback[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(feedbacks));
}

export function addFeedback(input: FeedbackInput): Feedback {
  const feedbacks = getFeedbacks();
  const newFeedback: Feedback = {
    id: crypto.randomUUID(),
    ...input,
    status: "new",
    votes: 0,
    createdAt: new Date(),
  };
  saveFeedbacks([newFeedback, ...feedbacks]);
  return newFeedback;
}

export function voteFeedback(id: string): void {
  const feedbacks = getFeedbacks();
  const updated = feedbacks.map(f =>
    f.id === id ? { ...f, votes: f.votes + 1 } : f
  );
  saveFeedbacks(updated);
}
```

---

## 制約・注意事項
- タイトルは必須、1〜100文字
- 説明文は任意、最大1000文字
- 新規投稿時のステータスは自動的に「new」
- LocalStorageの容量制限（約5MB）に注意
