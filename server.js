const express = require('express');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

// Import Routes
const authRoutes = require('./src/routes/authRoutes');
const studentRoutes = require('./src/routes/studentRoutes');
const adminRoutes = require('./src/routes/adminRoutes');
const scholarshipRoutes = require('./src/routes/scholarshipRoutes');
const recommendRoutes = require('./src/routes/recommendRoutes');
const pool = require('./src/config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// View Engine Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'scholarship-secret-key-change-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 hours
  })
);
app.use(express.static(path.join(__dirname, 'src/public')));

// Routes
app.use('/auth', authRoutes);
app.use('/student', studentRoutes);
app.use('/admin', adminRoutes);
app.use('/api/scholarships', scholarshipRoutes);
app.use('/api/recommend', recommendRoutes);

// Root route - redirect to login choice
app.get('/', (req, res) => {
  res.redirect('/auth');
});

// Database Test Endpoint
app.get('/api/test-db', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT NOW() AS current_time, DATABASE() AS current_db');
    res.json({ 
      connected: true, 
      current_time: rows[0].current_time,
      database: rows[0].current_db
    });
  } catch (error) {
    console.error('DB test error:', error);
    res.status(500).json({ 
      connected: false, 
      error: error.message 
    });
  }
});

// Error Handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', { message: 'Something went wrong!' });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).render('error', { message: 'Page not found' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Scholarship Recommendation System running on http://localhost:${PORT}`);
  console.log(`📊 Database test endpoint: http://localhost:${PORT}/api/test-db`);
});

