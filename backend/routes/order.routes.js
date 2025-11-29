// routes/order.routes.js
const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders } = require('../controllers/order.controller');
const { authMiddleware } = require('../middleware/auth.middleware');

// POST /api/orders/       -> create an order (protected)
router.post('/', authMiddleware, createOrder);

// GET /api/orders/my      -> get orders for logged-in user (protected)
router.get('/my', authMiddleware, getMyOrders);

module.exports = router;