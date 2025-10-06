const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "weak",
  database: "schoolDB",
});

const students = [
  ["Vasu", 24, "Rajkot"],
  ["Dhruv", 22, "Surat"]
];


const insertQuery = "INSERT INTO student (name, age, city) VALUES ?";

db.query(insertQuery, [students], (err, result) => {
  if (err) throw err;
  console.log("Records inserted:");
  console.log(result); // displays the result object
});

// Display the inserted data
db.query("SELECT * FROM student", (err, results) => {
  if (err) throw err;
  console.log("Current students in table:");
  console.table(results);
  db.end();
});
