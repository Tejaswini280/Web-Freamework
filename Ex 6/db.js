const mysql = require('mysql2');

// Step 1: Connect to MySQL without specifying a database
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'weak' // replace with your MySQL password
});

// Step 2: Connect to MySQL server
connection.connect((err) => {
  if (err) throw err;
  console.log('Connected to MySQL server');

  // Step 3: Create database if it doesn't exist
  connection.query('CREATE DATABASE IF NOT EXISTS ecommDB', (err) => {
    if (err) throw err;
    console.log('Database "ecommDB" is ready');

    // Step 4: Close this connection
    connection.end();
  });
});
