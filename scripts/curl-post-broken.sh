#!/bin/bash
# 壊れた JSON を POST /api/todos に送る（try-catch の前後で比べる用）
# 使い方: sh scripts/curl-post-broken.sh [ポート番号]（省略すると 3000）
URL=http://localhost:${1:-3000}/api/todos

echo "④ 壊れた JSON {\"title\":"
curl -s -w "\n  → HTTP %{http_code}\n" -X POST $URL -H "Content-Type: application/json" -d '{"title":'
