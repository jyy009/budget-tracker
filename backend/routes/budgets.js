import express from "express";
const router = express.Router();
import { db } from "../connect.js";
import verifyToken from "./authMiddleware.js";

// get all budgets from the table
router.get("/", verifyToken, (req, res) => {
  res.set("Content-Type", "application/json");

  const sql = "select * from budgets where user_id = ?";

  const userId = req.user.id;
  let data = { budgets: [] };

  db.all(sql, [userId], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    rows.forEach((row) => {
      data.budgets.push({
        id: row.id,
        name: row.name,
        max_amount: row.max_amount,
        user_id: row.user_id,
      });
    });
    let content = JSON.stringify(data);
    res.send(content);
  });
});

router.post("/", verifyToken, (req, res) => {
  res.set("content-type", "application/json");
  const sql =
    "insert into budgets(name, max_amount, user_id ) values (?, ?, ?)";

  let newId;

  try {
    db.run(
      sql,
      [req.body.name, req.body.max_amount, req.user.id],
      function (err) {
        if (err) throw err;
        newId = this.lastID;
        res.status(201);

        let data = {
          id: newId,
          name: req.body.name,
          max_amount: req.body.max_amount,
          user_id: req.user.id,
        };
        let content = JSON.stringify(data);
        res.send(content);
      }
    );
  } catch (err) {
    console.log(err.message);
    res.status(500);
    res.send(`{"code": 468}, "status": "${err.message}"`);
  }
});

router.delete("/:budgetId", verifyToken, (req, res) => {
  res.set("content-type", "application/json");
  const budgetId = req.params.budgetId;

  const deleteExpensesSql = "DELETE FROM expenses WHERE budget_id = ?";
  db.run(deleteExpensesSql, [budgetId], function (err) {
    if (err) {
      return res
        .status(500)
        .json({ error: "Failed to delete related expenses" });
    }
  });

  const sql = "delete from budgets where id = ? and user_id = ?";

  if (!budgetId) {
    return res.status(400).json({ error: "Missing budget ID" });
  }
  db.run(sql, [budgetId, req.user.id], function (err) {
    console.log("User ID:", req.user?.id, "Budget ID:", budgetId);

    if (err) {
      console.error("Delete error:", err);

      return res.status(500).json({ error: "Database error during delete" });
    }

    if (this.changes === 0) {
      return res
        .status(404)
        .json({ error: "budget not found or unauthorized" });
    }
    res.json({ status: 200, message: `expense ${budgetId} deleted` });
  });
});

export default router;
