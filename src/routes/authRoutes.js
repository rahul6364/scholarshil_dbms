const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// GET Login Page (Choice Screen)
router.get('/', authController.getLoginPage);
router.get('/login', authController.getLoginPage);

// GET Registration Page
router.get('/register', authController.getRegisterPage);

// POST Student Registration
router.post('/student/register', authController.studentRegister);

// POST Student Login
router.post('/student/login', authController.studentLogin);

// POST Admin Login
router.post('/admin/login', authController.adminLogin);

// GET Logout
router.get('/logout', authController.logout);

module.exports = router;

