require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Data
let students = [
  { id: 1, name: "ARYAN", email: "aryan@example.com", course: "CE" }
];

let currentId = 2;

// Routes

// Get all students
app.get('/api/students', (req, res) => {
  res.json({ data: students });
});

// Add student
app.post('/api/students', (req, res) => {
  const { name, email, course } = req.body;

  if (!name || !email || !course) {
    return res.status(400).json({ message: "All fields required" });
  }

  const student = {
    id: currentId++,
    name,
    email,
    course
  };

  students.push(student);
  res.json(student);
});

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});