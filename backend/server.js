const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: 5432,
});

// Daily word endpoint
app.get("/api/daily-word", async (req, res) => {
  const result = await pool.query("SELECT * FROM daily_words ORDER BY RANDOM() LIMIT 1");
  res.json(result.rows[0]);
});

// Lessons endpoint
app.get("/api/lessons", async (req, res) => {
  const result = await pool.query("SELECT * FROM lessons");
  res.json(result.rows);
});

// Quizzes endpoint
app.get("/api/quizzes", async (req, res) => {
  const result = await pool.query("SELECT * FROM quizzes");
  res.json(result.rows);
});

app.listen(4000, () => console.log("Backend running on port 4000"));

