import express from "express";
const router = express.Router();
import { db } from "../connect.js";
import verifyToken from "./authMiddleware.js";

// get all budgets from the table
router.get("/", verifyToken, (req, res) => {
  res.set("Content-Type", "application/json")
  
  const sql = "select * from budgets where user_id = ?";

  const userId = req.user.id
  let data = { budgets: [] };

  try {
    db.all(sql, [userId], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      rows.forEach((row) => {
        data.budgets.push({
          id: row.id,
          name: row.name,
          max_amount: row.max_amount,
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

router.post("/", verifyToken, (req, res) => {
  res.set("content-type", "application/json");
  const sql = "insert into budgets(name, max_amount, user_id ) values (?, ?, ?)";
  
  let newId;

  try {
    db.run(sql, [req.body.name, req.body.max_amount, req.user.id], function (err) {
      if (err) throw err;
      newId = this.lastID; //built in. gives the auto increment integer
      res.status(201);

      let data = { status: 201, message: `budget ${newId} saved` };
      let content = JSON.stringify(data);
      res.send(content);
    });
  } catch (err) {
    console.log(err.message);
    res.status(500);
    res.send(`{"code": 468}, "status": "${err.message}"`);
  }
});

router.delete("/:id", (req, res) => {
  res.set("content-type", "application/json");
  const sql = "delete from budgets where id = ?";

  try {
    db.run(sql, [req.params.id], function (err) {
      if (err) throw err;
      res.status(500);

      let data = { status: 200, message: `budget ${req.params.id} deleted` };
      let content = JSON.stringify(data);
      res.send(content);
    });
  } catch (err) {
    console.log(err.message);
    res.status(500);
    res.send(`{"code": 500}, "status": "${err.message}"`);
  }
});

export default router;
