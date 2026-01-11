import mysql from "mysql";

const db = mysql.createConnection({
  host: "localhost",
  user: "fitsumko",
  password: "password123",
  database: "blog",
});

db.connect((err) => {
  if (err) {
    console.log("❌ DB connection failed:", err);
  } else {
    console.log("✅ DB connected");
  }
});

export default db;
