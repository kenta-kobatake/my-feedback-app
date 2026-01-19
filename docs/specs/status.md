# ステータス機能

## 概要
フィードバックの進行状況を示すステータスを表示する機能。

## ステータス定義

| 値 | 表示名 | 説明 | カラー |
|----|--------|------|--------|
| `new` | 新規 | 新しく投稿された状態 | 青系 |
| `under_review` | 検討中 | 検討・対応中の状態 | 黄系 |
| `completed` | 完了 | 対応完了の状態 | 緑系 |

## MVP仕様
- 投稿時は自動的に「新規」ステータス
- ステータスの変更機能は**Phase 2で実装予定**

---

## 画面仕様

### StatusBadge
- 各ステータスに対応した色のバッジ
- 表示名を日本語で表示

---

## データ仕様

### Status型
```typescript
type Status = "new" | "under_review" | "completed";
```

### 定数定義
```typescript
// src/lib/constants.ts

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
```

---

## コンポーネント仕様

### StatusBadge
```typescript
interface StatusBadgeProps {
  status: Status;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs ${STATUS_COLORS[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}
```

---

## 将来の拡張（Phase 2）
- 管理者によるステータス変更機能
- ステータスでのフィルタリング
- ステータス変更履歴の記録
