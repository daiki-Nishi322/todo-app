import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";


export const PATCH = async (
  request: Request,
  { params }: { params: Promise<{ id: string }> }, // ① URLの中の id。Next.js 16 では Promise
) => {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "ログインしていません" }, { status: 401 });
  }
  const { id } = await params; // ② 届くのを待って取り出す（"2" などの文字列）
  const todo = await prisma.todo.findUnique({ where: { id: Number(id) } }); // ③ 数字にして、DB から1件探す（Todo::find() にあたる）

  if (!todo) {
    // ④ 見つからない（null）なら 404 で早期リターン
    return Response.json({ error: "見つかりません" }, { status: 404 });
  }
  if (todo.userId !== session.user.id) {
    return Response.json({ error: "権限がありません" }, { status: 403 });
  }
  const { content } = await request.json();

  const memo = await prisma.memo.upsert({
    where: { todoId: Number(id) },
    create: { todoId: Number(id), content },
    update: { content },
  });
  return Response.json(memo);
};
