const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Student Management System API is Running");
});

app.get("/students", (req, res) => {
  db.all("SELECT * FROM students", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.post("/students", (req, res) => {
  const { name, email, course } = req.body;

  db.run(
    "INSERT INTO students(name,email,course) VALUES(?,?,?)",
    [name, email, course],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ message: "Student Added Successfully", id: this.lastID });
    }
  );
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});