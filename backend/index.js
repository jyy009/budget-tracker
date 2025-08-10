import { db } from "./connect.js";
import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.status(200);
  res.send("service is online");
});

// get all budgets from the table
app.get("/budgets", (req, res) => {
  res.set("content-type", "application/json");
  const sql = "select * from budgets";
  let data = { budgets: [] };
  try {
    db.all(sql, [], (err, rows) => {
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

app.post("/budgets", (req, res) => {
  res.set("content-type", "application/json");
  const sql = "insert into budgets(name, max_amount) values (?, ?)";
  let newId;

  try {
    db.run(sql, [req.body.name, req.body.max_amount], function (err) {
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

app.delete('/budgets/:id', (req, res) => {
res.set("content-type", "application/json");
  const sql = 'delete from budgets where id = ?'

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
})

app.listen(3000, (err) => {
  if (err) {
    console.log("error", err.message);
  }
  console.log("App listening on port 3000");
});
