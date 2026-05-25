const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "your-railway-host",
  user: "your-railway-user",
  password: "your-railway-password",
  database: "railway"
});

app.post('/tasks', (req, res) => {
  const { title, description } = req.body;
  db.query("INSERT INTO tasks (title, description) VALUES (?, ?)", 
    [title, description], 
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send({ id: result.insertId, title, description });
    });
});

app.get('/tasks', (req, res) => {
  db.query("SELECT * FROM tasks", (err, results) => {
    if (err) return res.status(500).send(err);
    res.send(results);
  });
});

app.put('/tasks/:id', (req, res) => {
  const { title, description } = req.body;
  db.query("UPDATE tasks SET title=?, description=? WHERE id=?", 
    [title, description, req.params.id], 
    (err) => {
      if (err) return res.status(500).send(err);
      res.send({ message: "Task updated" });
    });
});

app.delete('/tasks/:id', (req, res) => {
  db.query("DELETE FROM tasks WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.send({ message: "Task deleted" });
  });
});

app.listen(3000, () => console.log("API running on port 3000"));
