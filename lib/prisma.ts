// DB を操作する道具（PrismaClient）を1つだけ作って、アプリ全体で使い回す（ステップ7・AIが準備）
// ステップ8で、route.ts から import { prisma } from "@/lib/prisma" として使う
import { PrismaClient } from "@/lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// ① DB の住所（.env の DATABASE_URL）を使って、PostgreSQL につなぐ部品を作る
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

// ② 開発中は、ファイルを保存するたびに Next.js がコードを読み直す。
//    そのたびに new PrismaClient() すると DB への接続がどんどん増えるので、
//    一度作ったものを globalThis（読み直しても消えない場所）に置いて使い回す
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
