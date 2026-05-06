const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: 'RttPss3355!',
  database: 'auti_db'
});

db.connect((err) => {
  if (err) {
    console.error('MySQL connection failed:', err.message);
    process.exit(1);
  }
  console.log('Connected to MySQL (auti_db)');
});

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});


app.get('/auti', (req, res) => {
  db.query('SELECT * FROM auti', (err, result) => {
    if (err) {
      console.error('DB query error:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(result);
  });
});


app.listen(3000, () => {
  console.log('Server running on port 3000');
});