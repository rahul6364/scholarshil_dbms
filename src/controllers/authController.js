const pool = require('../config/db');
const bcrypt = require('bcryptjs');

// GET Login Choice Page
exports.getLoginPage = (req, res) => {
  res.render('index');
};

// POST Student Login
exports.studentLogin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    // Note: Using bcrypt for security (production best practice)
    // Original requirement: SELECT * FROM Student WHERE email = ? AND password = ?;
    const [rows] = await pool.query(
      'SELECT * FROM Student WHERE email = ?',
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const student = rows[0];
    const validPassword = await bcrypt.compare(password, student.password);

    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    req.session.studentId = student.student_id;
    req.session.studentName = student.name;
    req.session.userType = 'student';

    res.redirect('/student/dashboard');
  } catch (error) {
    console.error('Student login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
};

// POST Admin Login
exports.adminLogin = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  try {
    // Note: Using bcrypt for security (production best practice)
    // Original requirement: SELECT * FROM Admin WHERE username = ? AND password = ?;
    const [rows] = await pool.query(
      'SELECT * FROM Admin WHERE username = ?',
      [username]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const admin = rows[0];
    const validPassword = await bcrypt.compare(password, admin.password);

    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    req.session.adminId = admin.admin_id;
    req.session.adminName = admin.username;
    req.session.userType = 'admin';

    res.redirect('/admin/dashboard');
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
};

// GET Registration Page
exports.getRegisterPage = (req, res) => {
  res.render('register');
};

// POST Student Registration
exports.studentRegister = async (req, res) => {
  const { name, email, password, gender, community, religion, income, percentage, sports, disability } = req.body;

  // Validation
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  try {
    // Check if email already exists
    const [existing] = await pool.query(
      'SELECT student_id FROM Student WHERE email = ?',
      [email]
    );

    if (existing.length > 0) {
      return res.status(409).json({ error: 'Email already registered. Please login instead.' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new student
    await pool.query(
      `INSERT INTO Student (name, email, password, gender, community, religion, income, percentage, sports, disability)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        email,
        hashedPassword,
        gender || null,
        community || null,
        religion || null,
        income ? parseFloat(income) : null,
        percentage ? parseFloat(percentage) : null,
        sports ? 1 : 0,
        disability ? 1 : 0
      ]
    );

    // Auto-login after registration
    const [newStudent] = await pool.query(
      'SELECT student_id, name FROM Student WHERE email = ?',
      [email]
    );

    req.session.studentId = newStudent[0].student_id;
    req.session.studentName = newStudent[0].name;
    req.session.userType = 'student';

    res.json({ message: 'Registration successful! Redirecting...', redirect: '/student/dashboard' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Server error during registration' });
  }
};

// GET Logout
exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Error during logout' });
    }
    res.redirect('/');
  });
};

