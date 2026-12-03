#!/bin/bash
# Muse §16 の3：curl -i でステータス行（HTTP/1.1 200 OK など）を見る
# 使い方: sh scripts/curl-i-check.sh [ポート番号]（省略すると 3000）
URL=http://localhost:${1:-3000}/api/todos

echo "===== GET（一覧）====="
curl -i $URL
echo
echo
echo "===== POST（空のタイトル）====="
curl -i -X POST $URL -H "Content-Type: application/json" -d '{"title":""}'
echo
