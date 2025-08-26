import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../connect.js";

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

router.get("/", (req, res) => {
  res.set("Content-Type", "application/json");
  const sql = "select * from users";
  let data = { users: [] };
  try {
    db.all(sql, [], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      rows.forEach((row) => {
        data.users.push({
          username: row.username,
          pw_hash: row.pw_hash,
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

router.post("/register", (req, res) => {
  const { username, pw_hash } = req.body;
  const hashedPw = bcrypt.hashSync(pw_hash, 8);

  const sql = "INSERT INTO users (username, pw_hash) VALUES (?, ?)";

  db.run(sql, [username, hashedPw], function (err) {
    if (err) {
      return res.status(400).json({ error: "Username already exists" });
    }
    res.status(201).json({ message: "User registered", userId: this.lastID });
  });
});

router.post("/login", (req, res) => {
    console.log("Request body:", req.body);

  const { username, password } = req.body;
  const sql = "SELECT * FROM users WHERE username = ?";

  db.get(sql, [username], (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(404).json({ error: "User not found" });

    const passwordIsValid = bcrypt.compareSync(password, user.pw_hash);

    if (!passwordIsValid) {
      return res.status(401).json({ error: "Invalid password" });
    }

    // Sign JWT token
    const token = jwt.sign(
      { id: user.id, username: user.username },
      JWT_SECRET,
      {
        expiresIn: 86400, // 24 hours
      }
    );

    res.json({ message: "Login successful", token });
  });
});

export default router;
