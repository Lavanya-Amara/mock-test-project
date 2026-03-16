const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

const authRoutes = require("./routes/auth");
const classRoutes = require("./routes/classes");

app.use(cors());
app.use("/api", classRoutes);
app.use(express.json());

/* MySQL Connection */

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "admin",   // put your mysql password if any
  database: "mock_test"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("MySQL Connected");
  }
});

/* Routes */

app.use("/api", authRoutes);

/* Server */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});