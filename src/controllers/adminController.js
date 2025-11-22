const pool = require('../config/db');

// GET Admin Dashboard
exports.getDashboard = async (req, res) => {
  if (!req.session.adminId) {
    return res.redirect('/');
  }

  try {
    res.render('admin_dashboard', {
      adminName: req.session.adminName
    });
  } catch (error) {
    console.error('Admin dashboard error:', error);
    res.status(500).render('error', { message: 'Error loading dashboard' });
  }
};

// POST Add Provider
exports.addProvider = async (req, res) => {
  if (!req.session.adminId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { name, type, contact_email } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Provider name is required' });
  }

  try {
    await pool.query(
      'INSERT INTO Provider (name, type, contact_email) VALUES (?, ?, ?)',
      [name, type || null, contact_email || null]
    );

    res.json({ message: 'Provider added successfully' });
  } catch (error) {
    console.error('Add provider error:', error);
    res.status(500).json({ error: 'Error adding provider' });
  }
};

// POST Add Scholarship
exports.addScholarship = async (req, res) => {
  if (!req.session.adminId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { provider_id, name, amount, deadline, description, min_income, min_percentage, gender, community, sports_required, disability_required } = req.body;

  if (!name || !provider_id) {
    return res.status(400).json({ error: 'Scholarship name and provider ID are required' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO Scholarship (provider_id, name, amount, deadline, description) VALUES (?, ?, ?, ?, ?)',
      [provider_id, name, amount || null, deadline || null, description || null]
    );

    const scholarshipId = result.insertId;

    // Insert criteria
    await pool.query(
      'INSERT INTO Criteria (scholarship_id, min_income, min_percentage, gender, community, sports_required, disability_required) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [scholarshipId, min_income || null, min_percentage || null, gender || 'Any', community || 'Any', sports_required || 0, disability_required || 0]
    );

    res.json({ message: 'Scholarship added successfully', scholarship_id: scholarshipId });
  } catch (error) {
    console.error('Add scholarship error:', error);
    res.status(500).json({ error: 'Error adding scholarship' });
  }
};

// PUT Update Scholarship
exports.updateScholarship = async (req, res) => {
  if (!req.session.adminId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { id } = req.params;
  const { name, amount, deadline, description, min_income, min_percentage, gender, community, sports_required, disability_required } = req.body;

  try {
    await pool.query(
      'UPDATE Scholarship SET name = ?, amount = ?, deadline = ?, description = ? WHERE scholarship_id = ?',
      [name, amount, deadline, description, id]
    );

    // Update criteria
    await pool.query(
      'UPDATE Criteria SET min_income = ?, min_percentage = ?, gender = ?, community = ?, sports_required = ?, disability_required = ? WHERE scholarship_id = ?',
      [min_income, min_percentage, gender, community, sports_required, disability_required, id]
    );

    res.json({ message: 'Scholarship updated successfully' });
  } catch (error) {
    console.error('Update scholarship error:', error);
    res.status(500).json({ error: 'Error updating scholarship' });
  }
};

// DELETE Scholarship
exports.deleteScholarship = async (req, res) => {
  if (!req.session.adminId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { id } = req.params;

  try {
    await pool.query('DELETE FROM Scholarship WHERE scholarship_id = ?', [id]);
    res.json({ message: 'Scholarship deleted successfully' });
  } catch (error) {
    console.error('Delete scholarship error:', error);
    res.status(500).json({ error: 'Error deleting scholarship' });
  }
};

// GET All Applications
exports.getAllApplications = async (req, res) => {
  if (!req.session.adminId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  try {
    const [rows] = await pool.query(
      `SELECT a.application_id, a.status, a.applied_date,
              st.name AS student_name, st.email AS student_email,
              s.name AS scholarship_name, s.amount
       FROM Application a
       JOIN Student st ON st.student_id = a.student_id
       JOIN Scholarship s ON s.scholarship_id = a.scholarship_id
       ORDER BY a.applied_date DESC`
    );

    res.json(rows);
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({ error: 'Error fetching applications' });
  }
};

// POST Approve/Reject Application
exports.updateApplicationStatus = async (req, res) => {
  if (!req.session.adminId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { id } = req.params;
  const { status } = req.body;

  if (!['APPROVED', 'REJECTED', 'PENDING'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  try {
    await pool.query(
      'UPDATE Application SET status = ? WHERE application_id = ?',
      [status, id]
    );

    res.json({ message: 'Application status updated successfully' });
  } catch (error) {
    console.error('Update application status error:', error);
    res.status(500).json({ error: 'Error updating application status' });
  }
};

// GET View Students
exports.viewStudents = async (req, res) => {
  if (!req.session.adminId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  try {
    const [rows] = await pool.query(
      'SELECT student_id, name, email, gender, community, income, percentage, sports, disability FROM Student ORDER BY created_at DESC'
    );

    res.json(rows);
  } catch (error) {
    console.error('View students error:', error);
    res.status(500).json({ error: 'Error fetching students' });
  }
};

