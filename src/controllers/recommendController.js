const pool = require('../config/db');

// GET Recommendations (EXACT QUERY FROM REQUIREMENTS)
exports.getRecommendations = async (req, res) => {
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

