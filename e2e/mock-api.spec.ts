// E2E：API の返事を偽物に差し替える（ステップ9 回4 後半）
// 偽物のデータは AI が準備。テストの中の3つは本人が書く
import { test, expect } from "@playwright/test";
import type { Todo } from "@/lib/todo";

// 一覧の API が返す偽物のデータ（形は lib/todo.ts の Todo と同じ）
const fakeTodos: Todo[] = [
  {
    memo: null,
    id: 1,
    title: "偽物のTODO",
    completed: false,
    deadline: null,
    createdAt: "2026-12-20T00:00:00.000Z",
  },
];

test("一覧の API を差し替えると、偽物のTODOだけが出る", async ({ page }) => {
  // ① /api/todos への GET を受け止めて、fakeTodos を返す（ページを開く前に書く）
  await page.route("**/api/todos", (route) =>
    route.fulfill({ json: fakeTodos }),
  );
  // ② ページを開く
  await page.goto("/");
  // ③ 「偽物のTODO」が出ていることを確かめる
  const falseTodo = page.getByText("偽物のTODO");
  await expect(falseTodo).toBeVisible();
});
