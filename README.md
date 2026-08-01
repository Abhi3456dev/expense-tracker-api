# Smart Expense Tracker API

A simple REST API to manage personal expenses — add, view, filter by category, calculate totals, and delete expenses. Built with Node.js and Express.

## Prerequisites

- Node.js (v18 or higher)
- npm

## Installation

1. Clone or download this repository
2. Install dependencies:
```bash
   npm install
```

## Running the Server

Start the server with:
```bash
node src/app.js
```

The server will run on `http://localhost:3000`.

## Running Tests

Run the test suite with:
```bash
npm test
```
In this test section we test all the endpoints:- creating expenses,validation,viewing expenses,calculating totals,filtering by category and deleting expenses.
## API Endpoints

### Add an Expense 

POST /expenses

Body (JSON):
```json
{
  "title": "Groceries",
  "amount": 45.5,
  "category": "Food",
  "date": "2026-07-01"
}
```
Returns `201 Created` with the new expense (including a generated `id`).

### View All Expenses

```GET /expenses```

Returns an array of all expenses.

### Filter Expenses by Category

```GET /expenses?category=Food```

Returns an array of expenses matching that category.

### Calculate Total Expenses

```GET /expenses/total```

Returns the total of all expenses:
```json
{ "category": "all", "total": 45.5, "count": 1 }
```

Add `?category=Food` to get the total for a single category instead.

### Delete an Expense

```DELETE /expenses/:id```

Returns `204 No Content` on success, or `404 Not Found` if the id doesn't exist.

## Project Structure

```
expense-tracker-api/
├── src/
│   ├── app.js           # Express app setup and server start
│   ├── store.js         # In-memory data storage
│   └── routes/
│       └── expenses.js  # All /expenses route handlers
├── tests/
│   └── expenses.test.js # Jest + Supertest test suite
├── package.json
└── README.md
```