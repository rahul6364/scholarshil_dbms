const pool = require('../config/db');

// GET All Scholarships (CRUD)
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

// GET Scholarship by ID
exports.getScholarshipById = async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query(
      `SELECT s.*, p.name AS provider_name, p.type AS provider_type,
              c.min_income, c.min_percentage, c.gender, c.community, 
              c.sports_required, c.disability_required
       FROM Scholarship s
       LEFT JOIN Provider p ON p.provider_id = s.provider_id
       LEFT JOIN Criteria c ON c.scholarship_id = s.scholarship_id
       WHERE s.scholarship_id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Scholarship not found' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Get scholarship error:', error);
    res.status(500).json({ error: 'Error fetching scholarship' });
  }
};

// POST Create Scholarship
exports.createScholarship = async (req, res) => {
  const { provider_id, name, amount, deadline, description, min_income, min_percentage, gender, community, sports_required, disability_required } = req.body;

  if (!name || !provider_id) {
    return res.status(400).json({ error: 'Name and provider ID are required' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO Scholarship (provider_id, name, amount, deadline, description) VALUES (?, ?, ?, ?, ?)',
      [provider_id, name, amount || null, deadline || null, description || null]
    );

    const scholarshipId = result.insertId;

    await pool.query(
      'INSERT INTO Criteria (scholarship_id, min_income, min_percentage, gender, community, sports_required, disability_required) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [scholarshipId, min_income || null, min_percentage || null, gender || 'Any', community || 'Any', sports_required || 0, disability_required || 0]
    );

    res.status(201).json({ message: 'Scholarship created successfully', scholarship_id: scholarshipId });
  } catch (error) {
    console.error('Create scholarship error:', error);
    res.status(500).json({ error: 'Error creating scholarship' });
  }
};

// PUT Update Scholarship
exports.updateScholarship = async (req, res) => {
  const { id } = req.params;
  const { name, amount, deadline, description, min_income, min_percentage, gender, community, sports_required, disability_required } = req.body;

  try {
    await pool.query(
      'UPDATE Scholarship SET name = ?, amount = ?, deadline = ?, description = ? WHERE scholarship_id = ?',
      [name, amount, deadline, description, id]
    );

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
  const { id } = req.params;

  try {
    await pool.query('DELETE FROM Scholarship WHERE scholarship_id = ?', [id]);
    res.json({ message: 'Scholarship deleted successfully' });
  } catch (error) {
    console.error('Delete scholarship error:', error);
    res.status(500).json({ error: 'Error deleting scholarship' });
  }
};

