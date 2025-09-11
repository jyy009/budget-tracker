import express from "express";
import cors from "cors";
import budgetRoutes from "./routes/budgets.js";
import expenseRoutes from "./routes/expenses.js";
import userRoutes from "./routes/users.js";
import dotenv from "dotenv";
dotenv.config();

const corsOptions = {
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

const app = express();
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/budgets", budgetRoutes);
app.use("/expenses", expenseRoutes);
app.use("/users", userRoutes);

const port = process.env.PORT || 8080;

app.listen(port, (err) => {
  if (err) {
    console.log("error", err.message);
  }
  console.log(`App listening on port ${port}`);
});
