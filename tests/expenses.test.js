const request = require("supertest");
const app = require("../src/app");
test("create the expense",async()=>{
  const res= await request(app).post("/expenses").send({
    title:"coffee",
    amount: 4,
    category:"Food",
    date:"2026-07-05"
  });
  expect(res.status).toBe(201);
  expect(res.body.title).toBe("coffee");
})
test("rejects when wrong data has received",async()=>{
  const res=await request(app).post("/expenses").send({
    title:"Coffee"
  });
  expect(res.status).toBe(400);
})
test("returns all expenses", async () => {
  const res = await request(app).get("/expenses");

  expect(res.status).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
});
test("total of all the expenses",async () =>{
  const res=await request(app).get("/expenses/total");
  expect(res.status).toBe(200);
  expect(typeof res.body.total).toBe("number")
})
test("deletes an existing expense", async () => {
  const createRes = await request(app).post("/expenses").send({
    title: "Lunch",
    amount: 10,
    category: "Food",
    date: "2026-07-02",
  });

  const id = createRes.body.id;

  const deleteRes = await request(app).delete(`/expenses/${id}`);

  expect(deleteRes.status).toBe(204);
});
test("returns 404 when deleting a non-existent expense", async () => {
  const res = await request(app).delete("/expenses/does-not-exist");

  expect(res.status).toBe(404);
});
test("filters expenses by category", async () => {
  await request(app).post("/expenses").send({
    title: "Movie ticket",
    amount: 15,
    category: "Entertainment",
    date: "2026-07-03",
  });

  const res = await request(app).get("/expenses?category=Entertainment");

  expect(res.status).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
  expect(
    res.body.every((e) => e.category.toLowerCase() === "entertainment")
  ).toBe(true);
});
