# カテゴリ機能

## 概要
フィードバックを種別ごとに分類・フィルタリングできる機能。

## ユースケース
- ユーザーがフィードバック投稿時にカテゴリを選択する
- ユーザーがカテゴリで一覧をフィルタリングする
- カテゴリごとに色分けされたバッジを表示する

## カテゴリ定義

| 値 | 表示名 | 説明 | カラー |
|----|--------|------|--------|
| `feature` | 機能リクエスト | 新機能の要望 | 青系 |
| `bug` | バグ報告 | 不具合の報告 | 赤系 |
| `improvement` | 改善提案 | 既存機能の改善 | 緑系 |
| `other` | その他 | その他のフィードバック | グレー系 |

## 画面仕様

### カテゴリ選択（投稿フォーム）
- ドロップダウン形式
- デフォルト値: `feature`
- 必須項目

### カテゴリバッジ（一覧表示）
- 各カテゴリに対応した色のバッジ
- 表示名を日本語で表示

### カテゴリフィルター
- 「すべて」+ 各カテゴリのボタン/タブ
- 選択中のカテゴリをハイライト

## データ仕様

### Category型
```typescript
type Category = "feature" | "bug" | "improvement" | "other";
```

### 定数定義
```typescript
// src/lib/constants.ts

export const CATEGORY_LABELS: Record<Category, string> = {
  feature: "機能リクエスト",
  bug: "バグ報告",
  improvement: "改善提案",
  other: "その他",
};

export const CATEGORY_COLORS: Record<Category, string> = {
  feature: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  bug: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  improvement: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  other: "bg-zinc-100 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-200",
};
```

## コンポーネント仕様

### CategoryBadge
```typescript
interface CategoryBadgeProps {
  category: Category;
}
```

### CategoryFilter
```typescript
interface CategoryFilterProps {
  selected: Category | "all";
  onChange: (category: Category | "all") => void;
}
```

## 制約・注意事項
- カテゴリは固定の4種類（DB制約あり）
- カテゴリの追加・変更は設計変更が必要
- フィルター状態はURLクエリパラメータで管理（予定）
