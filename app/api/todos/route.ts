// /api/todos：TODOの一覧を返す（GET）・1件追加する（POST）API
// データは PostgreSQL に保存する（ステップ8で配列から置き換えた）

import { prisma } from "@/lib/prisma";
import { isNewTodoInput } from "@/lib/validate-todo";
import { auth } from "@/auth";

// ① GET：DB から全件を取って返す（Eloquent の Todo::all() にあたる）
export const GET = async () => {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "ログインしていません" }, { status: 401 });
  }
  const todos = await prisma.todo.findMany({
    include: { memo: true },
    where: { userId: session.user.id },
  });
  return Response.json(todos);
};

// ② POST：届いた title で1件作って、作った1件を返す（Eloquent の Todo::create() にあたる）
//    1. 壊れた JSON なら 400（request.json() が投げるエラーを catch で受ける）
//    2. 型ガードで title を確かめ、空なら 400
//    3. DB に保存する。id・completed・createdAt は DB が自動で入れる
export const POST = async (request: Request) => {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "ログインしていません" }, { status: 401 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "JSONの形が正しくありません" },
      { status: 400 },
    );
  }
  if (!isNewTodoInput(body)) {
    return Response.json(
      { error: "タイトルを入力してください" },
      { status: 400 },
    );
  }

  const createTodo = await prisma.todo.create({
    data: { title: body.title, userId: session.user.id },
  });

  return Response.json(createTodo);
};
