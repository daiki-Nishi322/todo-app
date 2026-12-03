// 外から届いたデータ（request.json() の結果）が、TODOの追加に使える形かを確かめる型ガード
// true を返したら、TypeScript は value を { title: string } として扱ってくれる
export const isNewTodoInput = (value: unknown): value is { title: string } => {
  // ===== テストを書いたあとに、ここを自分で書く =====
  if (typeof value !== "object") {
    return false;
  }

  if (value === null) {
    return false;
  }
  if (Array.isArray(value)) {
    return false;
  }

  if (!("title" in value)) {
    return false;
  }

  if (typeof value.title !== "string") {
    return false;
  }

  if (value.title.trim() === "") {
    return false;
  }

  return true;
};
