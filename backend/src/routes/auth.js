const express = require('express');
const router = express.Router();
const pool = require('../db');

// ensure users table exists if database is reachable
let dbAvailable = true;
async function init() {
  const createTable = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      email VARCHAR(255),
      phone VARCHAR(50)
    )
  `;
  try {
    await pool.query(createTable);
    console.log('Users table is ready');
  } catch (err) {
    console.error('Unable to initialize database, falling back to memory store', err.message);
    dbAvailable = false;
  }
}
init();

// in-memory fallback store
const memoryUsers = [];

router.post('/signup', async (req, res) => {
  const { username, password, email, phone } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'username and password required' });
  }

  if (dbAvailable) {
    try {
      const [result] = await pool.query(
        'INSERT INTO users (username,password,email,phone) VALUES (?,?,?,?)',
        [username, password, email, phone]
      );
      return res.status(201).json({ message: 'User created' });
    } catch (err) {
      console.error('DB signup error', err.message);
      if (err.code === 'ENOTFOUND' || err.code === 'ECONNREFUSED') {
        // toggle fallback
        dbAvailable = false;
        console.warn('Switching to memory store due to DB connectivity problems');
      }
      return res.status(500).json({ error: 'Database error' });
    }
  }

  // fallback path
  if (memoryUsers.find((u) => u.username === username)) {
    return res.status(409).json({ error: 'User already exists' });
  }
  memoryUsers.push({ username, password, email, phone });
  return res.status(201).json({ message: 'User created (memory)' });
});

router.post('/signin', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'username and password required' });
  }

  if (dbAvailable) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM users WHERE username = ? AND password = ? LIMIT 1',
        [username, password]
      );
      if (rows.length === 0) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      return res.status(250).json({ message: 'Login successful' });
    } catch (err) {
      console.error('DB signin error', err.message);
      if (err.code === 'ENOTFOUND' || err.code === 'ECONNREFUSED') {
        dbAvailable = false;
        console.warn('Switching to memory store due to DB connectivity problems');
      }
      return res.status(500).json({ error: 'Database error' });
    }
  }

  // memory store lookup
  const user = memoryUsers.find((u) => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials (memory)' });
  }
  return res.status(250).json({ message: 'Login successful (memory)' });
});

module.exports = router;
