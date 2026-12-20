// Playwright（E2E テスト）の設定（ステップ9 回4・AIが準備）
// 実行: npx playwright test
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  // ① テストファイルを置くフォルダ。Vitest のテスト（*.test.ts）とは分ける
  testDir: "./e2e",

  use: {
    // ② page.goto("/") と書いたとき、どのサーバーを開くか
    baseURL: "http://localhost:3000",
  },

  // ③ どのブラウザで動かすか。今回は Chromium（Chrome の中身）だけ
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],

  // ④ テストの前に、アプリのサーバーを自動で立ち上げる（自分で npm run dev しなくてよい）
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    // 手元では、すでに npm run dev していればそれを使う。CI では毎回まっさらに立ち上げる
    reuseExistingServer: !process.env.CI,
  },
});
