// ログイン（認証）の設定ファイル（認証認可 区切り3・AIが準備）
// ここで作った道具を、API や画面から import して使う
import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  // ① ログインした人の情報を、Prisma で DB（User・Account・Session）に保存する
  adapter: PrismaAdapter(prisma),
  // ② GitHub でログインする。鍵は .env の AUTH_GITHUB_ID・AUTH_GITHUB_SECRET を自動で読む
  providers: [GitHub],
});

// 4つの道具
//   handlers：ログインの URL（/api/auth/...）で動く処理。route.ts で使う
//   auth：今ログインしている人を調べる。API の中で使う（区切り4）
//   signIn / signOut：ログイン・ログアウト（サーバー側で使う版）
