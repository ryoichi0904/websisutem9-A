# API仕様

## GET /api/messages

投稿一覧を取得する

レスポンス

```json
[
  {
    "id": 1,
    "username": "suzuki",
    "text": "こんにちは"
  }
]
```

---

## POST /api/messages

新しい投稿を追加する

リクエスト

```json
{
  "username": "suzuki",
  "text": "こんにちは"
}
```

レスポンス

```json
{
  "id": 1,
  "username": "suzuki",
  "text": "こんにちは"
}
```

---

## GET /api/messages/:id

特定の投稿を取得する

---

## DELETE /api/messages/:id

特定の投稿を削除する