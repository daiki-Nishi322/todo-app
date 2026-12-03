#!/bin/bash
# 変なデータで POST /api/todos を3回送り、最後に一覧を見る（型ガードの前後で比べる用）
# 使い方: sh scripts/curl-post-bad.sh [ポート番号]（省略すると 3000）
URL=http://localhost:${1:-3000}/api/todos

echo "① 空の文字 { \"title\": \"\" }"
curl -s -w "  → HTTP %{http_code}\n" -X POST $URL -H "Content-Type: application/json" -d '{"title":""}'
echo "② title がない { }"
curl -s -w "  → HTTP %{http_code}\n" -X POST $URL -H "Content-Type: application/json" -d '{}'
echo "③ 数字 { \"title\": 123 }"
curl -s -w "  → HTTP %{http_code}\n" -X POST $URL -H "Content-Type: application/json" -d '{"title":123}'

echo "--- 一覧 ---"
curl -s $URL
echo
