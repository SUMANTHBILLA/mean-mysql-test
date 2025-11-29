// controllers/order.controller.js
const Order = require('../models/order.model');
const Product = require('../models/product.model'); // optional if you want to validate product ids
const mongoose = require('mongoose');

/**
 * Creates an order for the logged-in user.
 * Expects body: { productIds: [string], totalAmount: Number, status?: String }
 * userId is taken from req.user.id (set by auth middleware)
 */
async function createOrder(req, res) {
    try {
        const userId = req.user && req.user.id;
        if (!userId) return res.status(401).json({ message: 'Unauthorized' });

        const { productIds, totalAmount, status } = req.body;

        if (!Array.isArray(productIds) || productIds.length === 0) {
            return res.status(400).json({ message: 'productIds must be a non-empty array' });
        }
        if (typeof totalAmount !== 'number' || totalAmount < 0) {
            return res.status(400).json({ message: 'totalAmount must be a positive number' });
        }

        // Optional: validate that each productId is a valid ObjectId and exists.
        // This is not required by you, but it's a helpful check.
        for (const pid of productIds) {
            if (!mongoose.isValidObjectId(pid)) {
                return res.status(400).json({ message: `Invalid product id: ${pid}` });
            }
        }

        // Optionally verify product existence (uncomment if needed):
        // const found = await Product.find({ _id: { $in: productIds } });
        // if (found.length !== productIds.length) return res.status(400).json({ message: 'Some productIds are invalid' });

        const order = new Order({
            userId,
            productIds,
            totalAmount,
            status // will default to 'pending' if not provided
        });

        const saved = await order.save();
        return res.status(201).json(saved);
    } catch (err) {
        console.error('createOrder error', err);
        return res.status(500).json({ message: 'Server error' });
    }
}

/**
 * Returns orders for the logged-in user
 */
async function getMyOrders(req, res) {
    try {
        const userId = req.user && req.user.id;
        if (!userId) return res.status(401).json({ message: 'Unauthorized' });

        const orders = await Order.find({ userId }).sort({ createdAt: -1 });
        return res.json(orders);
    } catch (err) {
        console.error('getMyOrders error', err);
        return res.status(500).json({ message: 'Server error' });
    }
}

module.exports = {
    createOrder,
    getMyOrders
};