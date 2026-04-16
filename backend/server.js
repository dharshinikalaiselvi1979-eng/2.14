const express = require("express");
const cors = require("cors");
const Database = require("better-sqlite3");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const db = new Database("gym.db");

/* TABLE */
db.prepare(`
CREATE TABLE IF NOT EXISTS sets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  exercise TEXT,
  weight INTEGER,
  reps INTEGER,
  date TEXT
)
`).run();

/* HEALTH */
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

/* CREATE */
app.post("/items", (req, res) => {
  const { exercise, weight, reps, date } = req.body;

  const stmt = db.prepare(
    "INSERT INTO sets (exercise, weight, reps, date) VALUES (?, ?, ?, ?)"
  );

  const result = stmt.run(exercise, weight, reps, date);

  res.json({
    id: result.lastInsertRowid,
    exercise,
    weight,
    reps,
    date
  });
});

/* READ */
app.get("/items", (req, res) => {
  const data = db.prepare("SELECT * FROM sets").all();
  res.json(data);
});

/* UPDATE */
app.put("/items/:id", (req, res) => {
  const { id } = req.params;
  const { exercise, weight, reps, date } = req.body;

  db.prepare(
    "UPDATE sets SET exercise=?, weight=?, reps=?, date=? WHERE id=?"
  ).run(exercise, weight, reps, date, id);

  res.json({ message: "updated" });
});

/* DELETE */
app.delete("/items/:id", (req, res) => {
  const { id } = req.params;

  db.prepare("DELETE FROM sets WHERE id=?").run(id);

  res.json({ message: "deleted" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});