import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../connect.js";

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

router.post("/register", (req, res) => {
  const { username, password } = req.body;
  const hashedPassword = bcrypt.hashSync(password, 8);

  const sql = "INSERT INTO users (username, password) VALUES (?, ?)";

  db.run(sql, [username, hashedPassword], function (err) {
    if (err) {
      return res
        .status(400)
        .json({ error: "Username already exists" });
    }
    res.status(201).json({ message: "User registered", userId: this.lastID });
  });
});

router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const sql = "SELECT * FROM users WHERE username = ?";

  db.get(sql, [username, password], (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(404).json({ error: "User not found" });

    const passwordIsValid = bcrypt.compareSync(password, user.password);

    if (!passwordIsValid) {
      return res.status(401).json({ error: "Invalid password" });
    }

    // Sign JWT token
    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, {
      expiresIn: 86400, // 24 hours
    });

    res.json({ message: "Login successful", token });
  });
});

export default router;
