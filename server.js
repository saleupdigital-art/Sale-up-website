// ============================================
// Sale Up Digital - Backend Server
// Node.js + Express + PostgreSQL
// ============================================

const express = require('express');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- Middleware ----------
app.use(express.json());                 // parse JSON bodies
app.use(express.urlencoded({ extended: true })); // parse form bodies
app.use(express.static(path.join(__dirname, 'public'))); // serve index.html, css, js

// ---------- Database Setup (PostgreSQL) ----------
// On Render, DATABASE_URL is provided automatically when you attach a
// PostgreSQL database to your Web Service. Locally, put it in a .env file.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL && process.env.DATABASE_URL.includes('render.com')
    ? { rejectUnauthorized: false }
    : false
});

// Create the contact_messages table if it doesn't exist
async function initDb() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id SERIAL PRIMARY KEY,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        subject TEXT,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
      )
    `);
    console.log('✅ Connected to PostgreSQL and contact_messages table is ready');
  } catch (err) {
    console.error('❌ Database setup failed:', err.message);
  }
}
initDb();

// ---------- Helper: simple validation ----------
function validateContactInput({ full_name, email, message }) {
  const errors = [];

  if (!full_name || full_name.trim().length < 2) {
    errors.push('Full name is required (minimum 2 characters).');
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('A valid email address is required.');
  }
  if (!message || message.trim().length < 5) {
    errors.push('Message is required (minimum 5 characters).');
  }
  return errors;
}

// ============================================
// ROUTES
// ============================================

// POST /api/contact -> save a new contact form submission
app.post('/api/contact', async (req, res) => {
  const { full_name, email, subject, message } = req.body;

  const errors = validateContactInput({ full_name, email, message });
  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  try {
    const result = await pool.query(
      `INSERT INTO contact_messages (full_name, email, subject, message)
       VALUES ($1, $2, $3, $4) RETURNING id`,
      [full_name.trim(), email.trim(), (subject || '').trim(), message.trim()]
    );

    return res.status(201).json({
      success: true,
      message: 'Your message has been sent successfully! We will get back to you soon.',
      id: result.rows[0].id
    });
  } catch (err) {
    console.error('❌ Insert failed:', err.message);
    return res.status(500).json({
      success: false,
      errors: ['Something went wrong on our server. Please try again later.']
    });
  }
});

// GET /api/contact -> list all messages (for admin use)
app.get('/api/contact', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM contact_messages ORDER BY created_at DESC`
    );
    return res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error('❌ Fetch failed:', err.message);
    return res.status(500).json({ success: false, errors: ['Failed to fetch messages.'] });
  }
});

// DELETE /api/contact/:id -> delete a message (for admin use)
app.delete('/api/contact/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      `DELETE FROM contact_messages WHERE id = $1`,
      [id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, errors: ['Message not found.'] });
    }
    return res.json({ success: true, message: 'Message deleted.' });
  } catch (err) {
    console.error('❌ Delete failed:', err.message);
    return res.status(500).json({ success: false, errors: ['Delete failed.'] });
  }
});

// Fallback: serve index.html for the root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ---------- Start Server ----------
app.listen(PORT, () => {
  console.log(`🚀 Sale Up Digital server running at http://localhost:${PORT}`);
});
