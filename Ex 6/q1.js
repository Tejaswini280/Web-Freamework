const mysql = require("mysql2");

// Connect directly to ecommDB
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "weak", // replace with your password
  database: "ecommDB",
});

const createTableQuery = "CREATE TABLE IF NOT EXISTS student (  id INT AUTO_INCREMENT PRIMARY KEY,  name VARCHAR(50),  age INT,  city VARCHAR(50))";

db.query(createTableQuery, (err, result) => {
  if (err) throw err;
  console.log('Table "student" created or already exists');
});
