const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const { validateUserData } = require('./core/utils'); // Import the validation function
const app = express();
const port = 3000;

module.exports = app;

app.use(cors());
app.use(express.json());

// const connection = mysql.createConnection({
//   host: process.env.DB_HOST || 'db',
//   user: process.env.DB_USER || 'root',
//   password: process.env.DB_PASSWORD || 'my-secret-pw',
//   database: process.env.DB_NAME || 'mydatabase'
// });

// connection.connect((err) => {
//   if (err) {
//     console.error('Error connecting to the database:', err);
//     return;
//   }
//   console.log('Connected to the database');
// });

// Route for the homepage

app.use(express.static('../Front'));
app.get('/', (req, res) => {
  res.sendFile( '../Front/index.html');
});

// app.post('/data', (req, res) => {
//   console.log('Request body:', req.body);

//   const validation = validateUserData(req.body);

//   if (!validation.isValid) {
//     return res.status(400).json({ message: validation.message });
//   }

//   const { Name, Age, Hobbies } = req.body;

//   const query = 'INSERT INTO users (name, age, hobbies) VALUES (?, ?, ?)';
//   connection.query(query, [Name, Age, Hobbies.join(', ')], (err) => {
//     if (err) {
//       console.error('Error inserting data into the database:', err);
//       return res.status(500).json({ message: 'Error saving data' });
//     }
//     res.json({ message: 'Data received successfully' });
//   });
// });

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
