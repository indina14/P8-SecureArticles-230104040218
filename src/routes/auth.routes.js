const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

// Pastikan ejaan 'register' dan 'login' sama dengan di controller
router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;