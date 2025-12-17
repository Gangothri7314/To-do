const express = require('express');
const app = express();
const cors = require('cors');
const mysql = require('mysql2');

app.use(cors());
app.use(express.json());

// DB Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Ganga@157",
  database: "todoapp"
});

db.connect(err => {
  if (err) {
    console.error("DB Connection Error:", err);
    return;
  }
  console.log("Connected to database");
});

// ✅ GET all todos
app.get('/', (req, res) => {
  db.query('SELECT * FROM todoItems', (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Failed to fetch items" });
    }
    res.json(result);
  });
});

// ✅ ADD todo
app.post('/add-item', (req, res) => {
  const { text } = req.body;

  db.query(
    'INSERT INTO todoItems (itemDescription) VALUES (?)',
    [text],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: "Insert failed" });
      }
      res.status(201).json({
        message: "Item added",
        id: result.insertId
      });
    }
  );
});

// ✅ EDIT todo
app.put('/edit-item', (req, res) => {
  const { ID, itemDescription } = req.body;

  db.query(
    'UPDATE todoItems SET itemDescription=? WHERE ID=?',
    [itemDescription, ID],
    err => {
      if (err) {
        return res.status(500).json({ error: "Update failed" });
      }
      res.json({ message: "Item updated" });
    }
  );
});

// ✅ DELETE todo
app.delete('/delete-item/:id', (req, res) => {
  const { id } = req.params;

  db.query(
    'DELETE FROM todoItems WHERE ID=?',
    [id],
    err => {
      if (err) {
        return res.status(500).json({ error: "Delete failed" });
      }
      res.json({ message: "Item deleted" });
    }
  );
});

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
