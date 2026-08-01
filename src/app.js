// app.js
const express = require("express");
const expensesRouter = require("./routes/expenses");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Smart Expense Tracker API is running" });
});

app.use("/expenses", expensesRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;