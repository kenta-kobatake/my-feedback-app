# プロジェクト構造

## ディレクトリ構成

```
my-feedback-app/
├── docs/                    # SDD（仕様駆動開発）ドキュメント
│   ├── structure.md         # プロジェクト構造（本ファイル）
│   ├── tech.md              # 技術スタック
│   ├── product.md           # プロダクト概要
│   ├── requirements.md      # 要件定義書
│   ├── design.md            # 基本設計書
│   └── tasks.md             # タスク管理
│
├── src/                     # ソースコード
│   ├── app/                 # Next.js App Router
│   │   ├── layout.tsx       # ルートレイアウト
│   │   ├── page.tsx         # トップページ（フィードバック一覧）
│   │   └── globals.css      # グローバルスタイル
│   │
│   ├── components/          # UIコンポーネント
│   │   ├── ui/              # 汎用UIパーツ
│   │   │   └── Button.tsx   # ボタンコンポーネント
│   │   ├── FeedbackCard.tsx # フィードバック表示カード
│   │   └── FeedbackForm.tsx # フィードバック投稿フォーム
│   │
│   ├── hooks/               # カスタムフック
│   │   └── useVote.ts       # 投票ロジック
│   │
│   ├── lib/                 # ユーティリティ・設定
│   │   ├── constants.ts     # 定数定義
│   │   └── supabase.ts      # Supabaseクライアント（予定）
│   │
│   └── types/               # TypeScript型定義
│       ├── feedback.ts      # Feedback関連の型
│       └── index.ts         # 型エクスポート
│
├── public/                  # 静的ファイル
│   └── *.svg                # アイコン・画像
│
├── package.json             # 依存関係・スクリプト
├── tsconfig.json            # TypeScript設定
├── tailwind.config.ts       # Tailwind CSS設定
├── next.config.ts           # Next.js設定
└── .env.local               # 環境変数（Git管理外）
```

## パスエイリアス

| エイリアス | 実際のパス |
|-----------|-----------|
| `@/*` | `./src/*` |

### 使用例
```typescript
import { Feedback } from "@/types/feedback";
import { FeedbackCard } from "@/components/FeedbackCard";
import { useVote } from "@/hooks/useVote";
```

## 命名規則

| 種別 | 規則 | 例 |
|------|------|-----|
| コンポーネント | PascalCase | `FeedbackCard.tsx` |
| フック | camelCase (use接頭辞) | `useVote.ts` |
| 型定義 | camelCase | `feedback.ts` |
| 定数 | UPPER_SNAKE_CASE | `CATEGORY_LABELS` |
| CSSクラス | Tailwind CSS | `className="..."` |
