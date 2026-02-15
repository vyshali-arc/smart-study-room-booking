const express = require('express');
const authController = require('../controllers/authController');
const { isAuthenticated, isNotAuthenticated } = require('../middleware/auth');

const router = express.Router();

router.post('/register', isNotAuthenticated, authController.signup);
router.post('/login', isNotAuthenticated, authController.login);
router.get('/logout', isAuthenticated, authController.logout);

module.exports = router;
