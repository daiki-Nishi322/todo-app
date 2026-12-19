import { configDefaults, defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

// Vitest の設定
export default defineConfig({
  resolve: {
    // ① "@/lib/todo" の "@" を、このフォルダ（todo-app）として読めるようにする。tsconfig.json の paths と同じ意味
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
  test: {
    // ② API（サーバー側）のテストなので、ブラウザではなく Node.js の環境で動かす
    environment: "node",

    setupFiles: ["dotenv/config"],

    // ③ e2e フォルダは Playwright のテストなので、Vitest では読まない（ステップ9 回4で追加）
    exclude: [...configDefaults.exclude, "e2e/**"],
  },
});
