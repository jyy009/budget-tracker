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

app.listen(300, (err) => {
  if (err) {
    console.log("error", err.message);
  }
  console.log("App listening on port 3000");
});
