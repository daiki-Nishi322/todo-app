#!/bin/bash
# PATCH /api/todos/[id] を送ってステータスを見る（ステップ8 3-a・3-b 用）
# 使い方: sh scripts/curl-patch.sh [id]（省略すると 999 ＝存在しない id）
ID=${1:-999}
URL=http://localhost:${PORT:-3000}/api/todos/$ID

echo "PATCH $URL"
curl -s -w "\n  → HTTP %{http_code}\n" -X PATCH $URL
