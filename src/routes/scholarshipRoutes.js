const express = require('express');
const router = express.Router();
const scholarshipController = require('../controllers/scholarshipController');

// GET All Scholarships
router.get('/', scholarshipController.getAllScholarships);

// GET Scholarship by ID
router.get('/:id', scholarshipController.getScholarshipById);

// POST Create Scholarship
router.post('/', scholarshipController.createScholarship);

// PUT Update Scholarship
router.put('/:id', scholarshipController.updateScholarship);

// DELETE Scholarship
router.delete('/:id', scholarshipController.deleteScholarship);

module.exports = router;

