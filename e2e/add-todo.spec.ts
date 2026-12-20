// E2E：TODO を追加すると一覧に出る（ステップ9 回4）
// 外側（import と test の枠）は AI が準備。中の4つは本人が書く
import { test, expect } from "@playwright/test";

test("TODOを追加すると一覧に出る", async ({ page }) => {

  const title = `掃除${Date.now()}`
  // ① ページを開く
  await page.goto("/")
  // ② テキスト欄にタイトルを入れる
  const text =  page.getByRole("textbox")
  await text.fill(title)
  // ③ 「追加」ボタンを押す
  const button =  page.getByRole("button",{name: "追加"})
  await button.click()
  // ④ そのタイトルが一覧に出ていることを確かめる
  const inputText =  page.getByText(title)
  await expect(inputText).toBeVisible()
});
