import express from "express";
import cors from "cors";
import budgetRoutes from "./routes/budgets.js";
import expenseRoutes from "./routes/expenses.js"

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/budgets", budgetRoutes);
app.use("/expenses", expenseRoutes);

app.listen(3000, (err) => {
  if (err) {
    console.log("error", err.message);
  }
  console.log("App listening on port 3000");
});
