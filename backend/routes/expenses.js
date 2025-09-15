import express from "express";
const router = express.Router();
import { db } from "../connect.js";
import verifyToken from "./authMiddleware.js";

// get all expenses from the table
router.get("/", verifyToken, (req, res) => {
  res.set("content-type", "application/json");
  const sql = "select * from expenses where user_id = ?";

  const userId = req.user.id;
  let data = { expenses: [] };

  try {
    db.all(sql, [userId], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      rows.forEach((row) => {
        data.expenses.push({
          id: row.id,
          description: row.description,
          amount: row.amount,
          budget_id: row.budget_id,
          user_id: row.user_id,
        });
      });
      let content = JSON.stringify(data);
      res.send(content);
    });
  } catch (err) {
    console.log(err.message);
    res.status(467);
    res.send(`{"code": 467}, "status": "${err.message}"`);
  }
});

router.get("/:budgetId", verifyToken, (req, res) => {
  res.set("content-type", "application/json");
  const sql = "select * from expenses where budget_id = ? and user_id = ?";

  const userId = req.user.id;
  const budgetId = req.params.budgetId;

  let data = { expenses: [] };

  db.all(sql, [budgetId, userId], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    rows.forEach((row) => {
      data.expenses.push({
        id: row.id,
        description: row.description,
        amount: row.amount,
        budget_id: row.budget_id,
        user_id: row.user_id,
      });
    });
    res.json(data.expenses);
  });
});

router.post("/", verifyToken, (req, res) => {
  res.set("content-type", "application/json");

  const sql =
    "insert into expenses(description, amount, user_id, budget_id) values (?, ?, ?, ?)";

  // let newId;

  const { description, amount, budget_id } = req.body;
  const userId = req.user.id;

  db.run(sql, [description, amount, userId, budget_id], function (err) {
    // if (err) throw err;
    // newId = this.lastID;
    // res.status(201);

    if (err) {
      console.error(err.message);
      return res.status(500).json({ code: 468, status: err.message });
    }
    const newId = this.lastID;

    // let data = { status: 201, message: `expense ${newId} saved` };
    let data = {
      id: newId,
      description: description,
      amount: amount,
      budget_id: budget_id,
      user_id: userId,
    };
    res.json(data);

    // let content = JSON.stringify(data);
    // res.send(content);
  });
});

router.delete("/:expenseId", verifyToken, (req, res) => {
  res.set("content-type", "application/json");
  const sql = "delete from expenses where id = ? and user_id = ?";

  const expenseId = req.params.expenseId;
  if (!expenseId) {
    return res.status(400).json({ error: "Missing expense ID" });
  }

  db.run(sql, [expenseId, req.user.id], function (err) {
    if (err) {
      return res.status(500).json({ error: "Database error during delete" });
    }

    if (this.changes === 0) {
      return res
        .status(404)
        .json({ error: "Expense not found or unauthorized" });
    }
    res.json({ status: 200, message: `expense ${expenseId} deleted` });
  });
});

export default router;
