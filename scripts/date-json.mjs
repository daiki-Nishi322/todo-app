// 実験：Date を JSON にして戻すと、何になる？（ステップ8の前の確認）
// 実行: node scripts/date-json.mjs

const todo = { id: 1, title: "読書", createdAt: new Date() };
console.log("① 元の createdAt の型:", typeof todo.createdAt, todo.createdAt instanceof Date);

const json = JSON.stringify(todo); // サーバーが Response.json で送るときにやっていること
console.log("② 送られる JSON:", json);

const received = JSON.parse(json); // 画面が res.json() で受け取るときにやっていること
console.log("③ 受け取った createdAt の型:", typeof received.createdAt, received.createdAt instanceof Date);
