const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

// DB connection
const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Create table if not exists
pool.query(`
  CREATE TABLE IF NOT EXISTS todos (
    id SERIAL PRIMARY KEY,
    task TEXT NOT NULL
  )
`);

app.post("/todos", async (req, res) => {
  const { task } = req.body;
  const result = await pool.query(
    "INSERT INTO todos(task) VALUES($1) RETURNING *",
    [task]
  );
  res.json(result.rows[0]);
});

app.get("/todos", async (req, res) => {
  const result = await pool.query("SELECT * FROM todos");
  res.json(result.rows);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
