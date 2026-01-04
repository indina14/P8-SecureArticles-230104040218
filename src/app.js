const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const path = require('path');

// Import routes
const authRoutes = require('./routes/auth.routes');
const articlesRoutes = require('./routes/articles.routes');

const app = express();

// ============================================
// MIDDLEWARE DASAR (WAJIB)
// ============================================
app.use(helmet());
app.use(cors());
app.use(express.json()); // Parsing JSON body
app.use(express.urlencoded({ extended: true }));

// ============================================
// API ROUTES
// ============================================

// Tes rute sederhana untuk memastikan server sehat
app.get('/ping', (req, res) => {
  res.status(200).json({ message: 'pong' });
});

// Gunakan rute auth
app.use('/api/auth', authRoutes);

// Gunakan rute articles
app.use('/api/articles', articlesRoutes);

// ============================================
// SIMPLE ERROR HANDLER (Untuk bypass error "next")
// ============================================
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Rute tidak ditemukan' });
});

app.use((err, req, res, next) => {
  console.error('Error Terdeteksi:', err.stack);
  res.status(500).json({ 
    success: false, 
    message: err.message || 'Internal Server Error' 
  });
});

module.exports = app;