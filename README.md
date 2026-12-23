# TODOアプリ
https://todo-app-tau-ivory-48.vercel.app/

## 作るもの
作業漏れが多い作業者があらゆる作業を忘れないようにタスクを追加していくため


## 機能
- タスクの一覧
- タスク追加、完了
- タスク削除
- タスクに関するメモ（タスク一つに対して一件）

## 構成
| 部分 | 使うもの | 役割 |
|---|---|---|
| 画面 | Next.js / React | 画面表示 |
| API | Route Handler | 画面操作に応じてバックエンドからDB操作 |
| データベース | PostgreSQL | タスク一覧を保管|
| 公開 | Vercel | 誰にでもみれるようにする|
| テスト | Vitest,Playwright | インテグテスト、E2E |
| ORM | Prisma | TypeScriptからDBを読み書きする |
| 本番DB | Neon | 本番用のDB |
| 状態管理 | TanStack Query | APIからの取得・更新と、取り直し |
| コンテナ | Docker | PostgreSQLをコンテナで管理 |
| CI | GitHub Actions | pushしたらテスト、リント、型チェックまで実施 |


## API
| メソッド | URL | 何をする |
|---|---|---|
| GET | /api/todos | タスクを取得 |
| POST | /api/todos | タスクを追加 |
| PATCH | /api/todos/[id] | 指定したタスクを書き換える（完了にする） |
| DELETE | /api/todos/[id] | 指定したタスクを削除 |
| PATCH | /api/todos/[id]/memo | タスクにメモを保存（なければ作る・あれば更新） |

## データの流れ（TODOを追加するとき）
追加ボタン押下 → useMutation → POST /api/todos（route.ts）→ DBに保存 → 成功を返す
→ onSuccess で取り直し → GET /api/todos（route.ts）→ DBから一覧を読む → useQuery が受け取り、一覧を表示


## データベースに保存するもの
Todoテーブル
- id：タスクの番号（DBが自動で付ける）
- title：やることの文字
- completed：完了したかどうか（true / false）
- deadline:タスクの期限
- createdAt：作った日時（DBが自動で付ける）
- memo ： タスクに関するメモ

Memoテーブル
- id：メモの番号（DBが自動で付ける）
- content：メモの内容
- todoId：メモに紐づくタスクのID
- createdAt：作った日時（DBが自動で付ける）
- todo：タスクとメモのリレーション

## 設計判断
- タスクに付与するメモはタスクに対して一件と決めた、判断理由としてはタスクに対して複数になるとメモではなく別な項目の機能になると思ったため
- CIのテストを動かす時、本番のNeonではなく、使い捨てのDBを立てた。理由としては、本番のDBを使用するとテストした際にデータが消える恐れがあるため。

## 今後の課題
- 現在本番公開しているが、認証の機能がないためURLを知っている人であれば誰でもアクセスできてしまうため、誰でもTODOを追加・削除できてしまいます。ログイン機能を入れて、自分のTODOだけ見られる・触れるようにする。

## 手元での動かし方
- DB を立ち上げる：docker compose up -d
- 部品を入れる：npm install
- .envにDATABASE_URLを書く
- テーブルを作る：npx prisma migrate deploy
- アプリを起動する：npm run dev
