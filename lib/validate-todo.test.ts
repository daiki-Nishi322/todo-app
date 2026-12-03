import { describe, it, expect } from "vitest";
import { isNewTodoInput } from "./validate-todo";

describe("isNewTodoInput", () => {
  // 1. 正しい形
  it('{ title: "読書" } なら true', () => {
    expect(isNewTodoInput({ title: "読書" })).toBe(true);
  });

  // 2. 空の文字
  it('{ title: "" } なら false', () => {
    expect(isNewTodoInput({ title: "" })).toBe(false);
  });

  // 3. title がない
  it("{} なら false", () => {
    expect(isNewTodoInput({})).toBe(false);
  });

  // 4. 数字
  it("{ title: 123 } なら false", () => {
    expect(isNewTodoInput({ title: 123 })).toBe(false);
  });

  // 5. 配列そのもの
  it('["読書"] なら false', () => {
    expect(isNewTodoInput(["読書"])).toBe(false);
  });

  // 6. null そのもの
  it("null なら false", () => {
    expect(isNewTodoInput(null)).toBe(false);
  });

  // 7. スペースだけ
  it('{ title: "   " } なら false', () => {
    expect(isNewTodoInput({ title: "   " })).toBe(false);
  });
});
