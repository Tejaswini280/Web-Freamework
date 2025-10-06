const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "weak",
  database: "ecommDB",
});

// Step 1: Delete a specific customer
const customerIdToDelete = 2; // Change this ID as needed

db.query("DELETE FROM customers WHERE id = ?",[customerIdToDelete], (err, result) => {
    if (err) throw err;
    console.log("Deleted record:", result);

    // Step 3: Display remaining customers
    db.query("SELECT * FROM customers", (err, results) => {
      if (err) throw err;
      console.log("Remaining customers:");
      console.table(results);
      db.end();
    });
  }
);
