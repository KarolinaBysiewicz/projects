const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

// Rejestracja
router.post('/register', authController.register);

// Logowanie
router.post('/login', authController.login);

module.exports = router;