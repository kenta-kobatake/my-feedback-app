# 投票機能

## 概要
フィードバックに対してアップボート（賛成）/ダウンボート（反対）ができる機能。

## ユースケース
- ユーザーがフィードバックにアップボートする
- ユーザーがフィードバックにダウンボートする
- 投票数がリアルタイムで更新される

## 画面仕様

### 投票ボタン
- **アップボートボタン**: ▲アイコン
- **投票数表示**: 現在の合計値
- **ダウンボートボタン**: ▼アイコン

### インタラクション
- クリック時に即座に投票数が反映
- ホバー時にボタンの色が変化
- アクセシビリティ: aria-label設定

## データ仕様

### 入力
| フィールド | 型 | 説明 |
|-----------|-----|------|
| feedbackId | string | 対象フィードバックのID |
| delta | number | +1（アップ）または -1（ダウン） |

### 出力
| フィールド | 型 | 説明 |
|-----------|-----|------|
| success | boolean | 成功/失敗 |
| newVotes | number | 更新後の投票数 |

## API仕様

### 投票API
- **メソッド**: POST
- **パス**: `/api/feedbacks/[id]/vote`
- **リクエストボディ**:
  ```json
  { "delta": 1 }
  ```
- **レスポンス**:
  ```json
  { "success": true, "votes": 42 }
  ```

## Supabase実装

### Server Action
```typescript
"use server"

export async function voteFeedback(id: string, delta: number) {
  const supabase = createClient();
  
  const { data, error } = await supabase.rpc('increment_votes', {
    feedback_id: id,
    delta: delta
  });
  
  return { success: !error, votes: data };
}
```

### RPC関数
```sql
CREATE OR REPLACE FUNCTION increment_votes(feedback_id UUID, delta INTEGER)
RETURNS INTEGER AS $$
DECLARE
  new_votes INTEGER;
BEGIN
  UPDATE feedbacks 
  SET votes = votes + delta, updated_at = NOW()
  WHERE id = feedback_id
  RETURNING votes INTO new_votes;
  
  RETURN new_votes;
END;
$$ LANGUAGE plpgsql;
```

## 制約・注意事項
- 現在は認証なしで無制限投票可能（将来的に制限追加予定）
- 投票数は負の値も許容
- オプティミスティックUIで即座に反映
