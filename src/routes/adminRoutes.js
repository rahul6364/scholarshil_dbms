const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Middleware to check admin authentication
const requireAdmin = (req, res, next) => {
  if (!req.session.adminId) {
    return res.redirect('/');
  }
  next();
};

// GET Admin Dashboard
router.get('/dashboard', requireAdmin, adminController.getDashboard);

// POST Add Provider
router.post('/providers', requireAdmin, adminController.addProvider);

// POST Add Scholarship
router.post('/scholarships', requireAdmin, adminController.addScholarship);

// PUT Update Scholarship
router.put('/scholarships/:id', requireAdmin, adminController.updateScholarship);

// DELETE Scholarship
router.delete('/scholarships/:id', requireAdmin, adminController.deleteScholarship);

// GET All Applications
router.get('/applications', requireAdmin, adminController.getAllApplications);

// POST Approve/Reject Application
router.post('/applications/:id/status', requireAdmin, adminController.updateApplicationStatus);

// GET View Students
router.get('/students', requireAdmin, adminController.viewStudents);

module.exports = router;

