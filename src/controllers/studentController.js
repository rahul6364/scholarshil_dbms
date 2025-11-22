const pool = require('../config/db');
const bcrypt = require('bcryptjs');

// GET Student Dashboard
exports.getDashboard = async (req, res) => {
  if (!req.session.studentId) {
    return res.redirect('/');
  }

  try {
    const [student] = await pool.query(
      'SELECT * FROM Student WHERE student_id = ?',
      [req.session.studentId]
    );

    if (student.length === 0) {
      return res.redirect('/');
    }

    res.render('student_dashboard', {
      student: student[0],
      studentName: req.session.studentName
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).render('error', { message: 'Error loading dashboard' });
  }
};

// GET Student Profile
exports.getProfile = async (req, res) => {
  if (!req.session.studentId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  try {
    const [rows] = await pool.query(
      'SELECT student_id, name, email, gender, community, religion, income, percentage, sports, disability FROM Student WHERE student_id = ?',
      [req.session.studentId]
    );

    res.json(rows[0] || {});
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Error fetching profile' });
  }
};

// GET All Scholarships
exports.getAllScholarships = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT s.scholarship_id, s.name, s.amount, s.deadline, s.description, 
              p.name AS provider_name, p.type AS provider_type
       FROM Scholarship s
       LEFT JOIN Provider p ON p.provider_id = s.provider_id
       ORDER BY s.created_at DESC`
    );

    res.json(rows);
  } catch (error) {
    console.error('Get scholarships error:', error);
    res.status(500).json({ error: 'Error fetching scholarships' });
  }
};

// GET Recommended Scholarships (EXACT QUERY FROM REQUIREMENTS)
exports.getRecommendedScholarships = async (req, res) => {
  if (!req.session.studentId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  try {
    const [rows] = await pool.query(
      `SELECT sc.name, sc.amount, pr.name AS provider
       FROM Student st
       JOIN Criteria c ON
           st.income <= c.min_income AND
           st.percentage >= c.min_percentage AND
           (c.gender = 'Any' OR c.gender = st.gender) AND
           (c.community = 'Any' OR c.community = st.community) AND
           (c.sports_required = 0 OR st.sports = 1) AND
           (c.disability_required = 0 OR st.disability = 1)
       JOIN Scholarship sc ON sc.scholarship_id = c.scholarship_id
       JOIN Provider pr ON pr.provider_id = sc.provider_id
       WHERE st.student_id = ?`,
      [req.session.studentId]
    );

    res.json(rows);
  } catch (error) {
    console.error('Get recommendations error:', error);
    res.status(500).json({ error: 'Error fetching recommendations' });
  }
};

// POST Apply for Scholarship
exports.applyForScholarship = async (req, res) => {
  if (!req.session.studentId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { scholarship_id } = req.body;

  if (!scholarship_id) {
    return res.status(400).json({ error: 'Scholarship ID is required' });
  }

  try {
    // Check if already applied
    const [existing] = await pool.query(
      'SELECT * FROM Application WHERE student_id = ? AND scholarship_id = ?',
      [req.session.studentId, scholarship_id]
    );

    if (existing.length > 0) {
      return res.status(400).json({ error: 'Already applied for this scholarship' });
    }

    await pool.query(
      'INSERT INTO Application (student_id, scholarship_id, status) VALUES (?, ?, "PENDING")',
      [req.session.studentId, scholarship_id]
    );

    res.json({ message: 'Application submitted successfully' });
  } catch (error) {
    console.error('Apply error:', error);
    res.status(500).json({ error: 'Error submitting application' });
  }
};

// GET View Applications
exports.viewApplications = async (req, res) => {
  if (!req.session.studentId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  try {
    const [rows] = await pool.query(
      `SELECT a.application_id, a.status, a.applied_date,
              s.name AS scholarship_name, s.amount,
              p.name AS provider_name
       FROM Application a
       JOIN Scholarship s ON s.scholarship_id = a.scholarship_id
       LEFT JOIN Provider p ON p.provider_id = s.provider_id
       WHERE a.student_id = ?
       ORDER BY a.applied_date DESC`,
      [req.session.studentId]
    );

    res.json(rows);
  } catch (error) {
    console.error('View applications error:', error);
    res.status(500).json({ error: 'Error fetching applications' });
  }
};

// POST Submit Feedback
exports.submitFeedback = async (req, res) => {
  if (!req.session.studentId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { rating, comment } = req.body;

  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Valid rating (1-5) is required' });
  }

  try {
    await pool.query(
      'INSERT INTO Feedback (student_id, rating, comment) VALUES (?, ?, ?)',
      [req.session.studentId, rating, comment || null]
    );

    res.json({ message: 'Feedback submitted successfully' });
  } catch (error) {
    console.error('Submit feedback error:', error);
    res.status(500).json({ error: 'Error submitting feedback' });
  }
};

