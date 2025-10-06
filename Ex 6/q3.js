const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'weak',
  database: 'ecommDB'
});

// Step 1: Create customers table if it doesn't exist
const createTableQuery = 'CREATE TABLE IF NOT EXISTS customers (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(50), email VARCHAR(50), city VARCHAR(50))';

db.query(createTableQuery, (err) => {
  if (err) throw err;
  console.log('Table "customers" created or already exists');

  // Step 2: Insert sample data
  const customers = [
    ['Amit', 'amit@example.com', 'Delhi'],
    ['Riya', 'riya@example.com', 'Mumbai'],
    ['John', 'john@example.com', 'Bangalore']
  ];

  const insertQuery = 'INSERT INTO customers (name, email, city) VALUES ?';

  db.query(insertQuery, [customers], (err, result) => {
    if (err) throw err;
    console.log('Sample customers inserted:', result);

    // Step 3: Select all records
    db.query('SELECT * FROM customers', (err, results) => {
      if (err) throw err;
      console.log('All customers:');
      console.table(results);
      db.end();
    });
  });
});
