const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("frontend/dist"));
app.use(express.static("public"));

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "board_app",
  password: "takamatsu",
  port: 5432,
});

// ★ 追加
pool.query("SELECT current_database()")
  .then(result => {
    console.log("接続中DB:", result.rows[0].current_database);
  })
  .catch(err => {
    console.error("DB接続エラー:", err);
  });

// メッセージ一覧取得
app.get("/api/messages", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM messages ORDER BY id DESC"
    );

    console.log("取得結果:", result.rows); // ★追加

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "取得失敗" });
  }
});

// メッセージ投稿
app.post("/api/messages", async (req, res) => {
  try {
    const { username, text } = req.body;

    const result = await pool.query(
      `INSERT INTO messages(username,text)
       VALUES($1,$2)
       RETURNING *`,
      [username, text]
    );

    console.log("追加結果:", result.rows[0]); // ★追加

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "投稿失敗" });
  }
});

// 特定メッセージ取得
app.get("/api/messages/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM messages WHERE id=$1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "見つかりません"
      });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "取得失敗" });
  }
});

// メッセージ削除
app.delete("/api/messages/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM messages WHERE id=$1",
      [id]
    );

    res.json({
      message: "削除完了"
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "削除失敗" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});