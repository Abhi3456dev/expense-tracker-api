
const express = require("express");
const crypto = require("crypto");
const store = require("../store");

const router = express.Router();


function validateExpenseInput(body) {
  const errors = [];

  if (!body.title || typeof body.title !== "string" || !body.title.trim()) {
    errors.push("title is required and must be a non-empty string");
  }
  if (
    body.amount === undefined ||
    typeof body.amount !== "number" ||
    isNaN(body.amount) ||
    body.amount <= 0
  ) {
    errors.push("amount is required and must be a positive number");
  }
  if (!body.category || typeof body.category !== "string" || !body.category.trim()) {
    errors.push("category is required and must be a non-empty string");
  }
  if (!body.date || isNaN(Date.parse(body.date))) {
    errors.push("date is required and must be a valid date string");
  }

  return errors;
}


router.post("/", (req, res) => {
  const errors = validateExpenseInput(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const expense = {
    id: crypto.randomUUID(),
    title: req.body.title.trim(),
    amount: req.body.amount,
    category: req.body.category.trim(),
    date: req.body.date,
  };

  store.add(expense);
  res.status(201).json(expense);
});


router.get("/", (req, res) => {
  const { category } = req.query;
  const result = category ? store.getByCategory(category) : store.getAll();
  res.json(result);
});
router.get("/total", (req, res) => {
  const { category } = req.query;
  const list = category ? store.getByCategory(category) : store.getAll();
  res.json({
    category: category || "all",
    total: store.totalAmount(list),
    count: list.length,
  });
});
router.delete("/:id", (req, res) => {
  const deleted = store.deleteById(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: "Expense not found" });
  }
  res.status(204).send();
});

module.exports = router;