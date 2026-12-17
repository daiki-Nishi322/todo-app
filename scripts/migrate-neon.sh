#!/bin/sh
# 本番（Neon）の DB に、prisma/migrations にある履歴を当てる（ステップ9 回1・AIが準備）
#
# 使い方:
#   sh scripts/migrate-neon.sh status   … Neon に、まだ当てていない履歴があるか見るだけ（何も変えない）
#   sh scripts/migrate-neon.sh deploy   … まだ当てていない履歴を Neon に当てる（テーブルができる）
#
# 準備: todo-app 直下に .env.neon を作り、1行だけ書く
#   DATABASE_URL="Neon の Connect 画面の接続文字列"
#   ※ .env.neon は .gitignore の「.env*」に当てはまるので、Git には入らない
#
# しくみ: prisma.config.ts の import "dotenv/config" は、ふだんは .env を読む。
#         DOTENV_CONFIG_PATH を指定すると、代わりにそのファイルを読む。
#         → .env（手元の Docker 用）は書き換えずに、接続先だけ Neon に変えられる

set -e

# ① 正しい場所で動かしているか、.env.neon があるかを確かめる
if [ ! -f .env.neon ]; then
  echo ".env.neon がありません。todo-app の直下で実行しているか、ファイルを作ったか確認してください"
  exit 1
fi

# ② 手元の設定が残っていると dotenv はそちらを優先するので、消してから読む
unset DATABASE_URL

# ③ status か deploy だけを受け付ける（migrate dev は本番では使わない）
case "$1" in
  status) DOTENV_CONFIG_PATH=.env.neon npx prisma migrate status ;;
  deploy) DOTENV_CONFIG_PATH=.env.neon npx prisma migrate deploy ;;
  *) echo "使い方: sh scripts/migrate-neon.sh status か deploy"; exit 1 ;;
esac
