// models/order.model.js
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: {
        type: Number, // MySQL User ID
        required: true,
        index: true
    },
    productIds: {
        type: [String], // store product _id strings from MongoDB
        default: []
    },
    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },
    status: {
        type: String,
        enum: ['pending', 'paid', 'shipped', 'cancelled', 'completed'],
        default: 'pending'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);