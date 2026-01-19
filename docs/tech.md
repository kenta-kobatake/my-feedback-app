# 技術スタック

## コア技術

| カテゴリ | 技術 | バージョン | 用途 |
|---------|------|-----------|------|
| フレームワーク | Next.js | 16.x | App Router、SSR/SSG |
| 言語 | TypeScript | 5.x | 型安全な開発 |
| スタイリング | Tailwind CSS | 4.x | ユーティリティファーストCSS |
| バックエンド | Supabase | - | PostgreSQL、認証、リアルタイム |

## フロントエンド

### Next.js 16 (App Router)
- **Server Components**: デフォルトでサーバーサイドレンダリング
- **Client Components**: `"use client"` ディレクティブで明示
- **ルーティング**: ファイルベースルーティング (`src/app/`)

### React 19
- **Hooks**: useState, useCallback, カスタムフック
- **状態管理**: React Hooks（外部ライブラリ不使用）

### Tailwind CSS v4
- **設定**: `tailwind.config.ts`
- **カスタムテーマ**: CSS変数による色定義
- **ダークモード**: `prefers-color-scheme` 対応

## バックエンド

### Supabase
- **データベース**: PostgreSQL
- **認証**: Supabase Auth（予定）
- **リアルタイム**: Realtime subscriptions（予定）
- **API**: 自動生成REST API

### 環境変数
```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## 開発ツール

| ツール | 用途 |
|--------|------|
| ESLint | コード品質チェック |
| TypeScript | 型チェック |
| PostCSS | CSS処理 |

## パッケージ一覧

### dependencies
```json
{
  "next": "16.1.3",
  "react": "19.2.3",
  "react-dom": "19.2.3",
  "@supabase/supabase-js": "予定"
}
```

### devDependencies
```json
{
  "typescript": "^5",
  "tailwindcss": "^4",
  "@tailwindcss/postcss": "^4",
  "eslint": "^9",
  "eslint-config-next": "16.1.3"
}
```

## ブラウザサポート
- Chrome (最新)
- Firefox (最新)
- Safari (最新)
- Edge (最新)
