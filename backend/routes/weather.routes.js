// routes/weather.routes.js
const express = require('express');
const router = express.Router();
const { getCurrentWeather } = require('../controllers/weather.controller');
const { authMiddleware } = require('../middleware/auth.middleware');

// GET /api/weather/current -> returns the current weather for Hyderabad coords
// Protected route per your instruction (if you want it public, remove authMiddleware)
router.get('/current', authMiddleware, getCurrentWeather);

module.exports = router;