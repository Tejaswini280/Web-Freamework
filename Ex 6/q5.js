const http = require('http');
const url = require('url');
const mysql = require('mysql2');
const fs = require('fs');
const querystring = require('querystring');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'weak',
  database: 'ecommDB'
});

// Serve HTML form and handle requests
const server = http.createServer((req, res) => {
  if (req.method === 'GET') {
    
   /**
    * URL : http://localhost:3000/
    * req.url --> '/'  
    * 
    * pasedUrl:
    * query: null,
    * pathname: '/',
    * path: '/', 
    * 
    * WHEN SUBMITTED WITH NAME
    * 
    * req.url --> '/search?name=Dhruvi'
    * 
    * parsedUrl :
    * query: 'name=Dhruvi',
    * pathname: '/search',
    * path: '/search?name=Dhruvi', 
    */

    const parsedUrl = url.parse(req.url);
    
   
if (parsedUrl.pathname === '/') {
      // Serve HTML form
      fs.readFile('searchStudent.html', (err, data) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'text/plain' });
          res.end('Error loading HTML form');
        } else {
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(data);
        }
      });
    } else if (parsedUrl.pathname === '/search') {
      // Get query parameter (student name)
      const query = querystring.parse(parsedUrl.query);
      //query = { name: 'Dhruvi' }
      const name = query.name;

      // Query database
      db.query('SELECT * FROM student WHERE name = ?', [name], (err, results) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'text/plain' });
          res.end('Database error');
        } else {
          console.log('Search for:', name);
          if (results.length === 0) {
            console.log('No student found.');
          } else {
            console.table(results);
          }
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(`<h3>Check server console for search results of "${name}"</h3>`);
        }
      });
    } else {
      // 404 for other routes
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Page not found');
    }
  }
});

server.listen(3000, () => {
  console.log(`Server running at http://localhost:3000`);
});
