const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

// Middleware to check student authentication
const requireStudent = (req, res, next) => {
  if (!req.session.studentId) {
    return res.redirect('/');
  }
  next();
};

// GET Student Dashboard
router.get('/dashboard', requireStudent, studentController.getDashboard);

// GET Profile
router.get('/profile', requireStudent, studentController.getProfile);

// GET All Scholarships
router.get('/scholarships', requireStudent, studentController.getAllScholarships);

// GET Recommended Scholarships
router.get('/recommended', requireStudent, studentController.getRecommendedScholarships);

// POST Apply for Scholarship
router.post('/apply', requireStudent, studentController.applyForScholarship);

// GET View Applications
router.get('/applications', requireStudent, studentController.viewApplications);

// POST Submit Feedback
router.post('/feedback', requireStudent, studentController.submitFeedback);

module.exports = router;

