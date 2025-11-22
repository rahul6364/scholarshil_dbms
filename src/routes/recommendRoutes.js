const express = require('express');
const router = express.Router();
const recommendController = require('../controllers/recommendController');

// GET Recommendations
router.get('/', recommendController.getRecommendations);

module.exports = router;

