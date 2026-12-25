// /api/todos/[id]：1件のTODOを操作するAPI
// [id] のフォルダ名が「URLの中の変わる部分」になる
//   例）PATCH /api/todos/2 → id は "2"（文字列）

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

// PATCH /api/todos/[id]：完了・未完了を切り替える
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

  // ⑤ DB の1件を書き換える（$todo->update() にあたる）。where＝どの1件か、data＝何をどう変えるか
  //    ※ todo.completed = ... と書いても、手元のコピーが変わるだけで DB は変わらない
  const updated = await prisma.todo.update({
    data: { completed: !todo.completed },
    where: { id: Number(id) },
  });
  return Response.json(updated);
};

// DELETE /api/todos/[id]：1件削除する
export const DELETE = async (
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) => {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "ログインしていません" }, { status: 401 });
  }
  const { id } = await params;
  const todo = await prisma.todo.findUnique({ where: { id: Number(id) } }); // ⑥ PATCH の③と同じ。DB から1件探す

  if (!todo) {
    return Response.json({ error: "見つかりません" }, { status: 404 });
  }
  if (todo.userId !== session.user.id) {
    return Response.json({ error: "権限がありません" }, { status: 403 });
  }

  // ⑦ 完了済みは消せない、というルールは API が決める（画面は結果を表示するだけ）
  if (todo.completed) {
    return Response.json(
      { error: "完了済みは削除できません" },
      { status: 400 },
    );
  }

  await prisma.todo.delete({ where: { id: Number(id) } }); // ⑧ DB から1件消す（$todo->delete() にあたる）
  return Response.json({ ok: true });
};
