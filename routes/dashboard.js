const express = require('express');
const dashboardController = require('../controllers/dashboardController');
const { isAuthenticated } = require('../middleware/auth');

const router = express.Router();

router.get('/', isAuthenticated, dashboardController.getDashboard);
router.post('/book-room', isAuthenticated, dashboardController.createBooking);
router.post('/cancel-booking', isAuthenticated, dashboardController.cancelBooking);

module.exports = router;
