const orderController = require('../controllers/order.controller');
const httpMocks = require('node-mocks-http');
const Order = require('../models/order.model');
const mongoose = require('mongoose'); // Need this to validate IDs

// Mock the Order Model dependencies
jest.mock('../models/order.model');

describe('Order Controller Unit Tests', () => {
    let req, res;

    beforeEach(() => {
        req = httpMocks.createRequest();
        res = httpMocks.createResponse();
        req.user = { id: 1 }; // Mock a logged-in MySQL user
        jest.spyOn(console, 'error').mockImplementation(() => { });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('should have a createOrder function', () => {
        expect(typeof orderController.createOrder).toBe('function');
    });

    it('should return 201 and create order', async () => {
        // FIXED: Use a valid 24-char MongoDB ObjectId
        const validId = new mongoose.Types.ObjectId().toString();

        req.body = {
            productIds: [validId],
            totalAmount: 500
        };

        // Mock the Mongoose .save() function
        Order.prototype.save = jest.fn().mockReturnValue(Promise.resolve({
            _id: "order123",
            userId: 1,
            totalAmount: 500,
            status: "pending"
        }));

        await orderController.createOrder(req, res);

        // Check for 201 Created
        expect(res.statusCode).toBe(201);
    });

    it('should return 400 if productIds missing', async () => {
        req.body = { totalAmount: 500 };
        await orderController.createOrder(req, res);
        expect(res.statusCode).toBe(400);
    });

    it('should get my orders', async () => {
        const mockOrders = [{ _id: 'o1', userId: 1, totalAmount: 100 }];
        // Mock find().sort() chain
        Order.find.mockReturnValue({
            sort: jest.fn().mockResolvedValue(mockOrders)
        });

        await orderController.getMyOrders(req, res);

        expect(res.statusCode).toBe(200);
        expect(res._getJSONData()).toEqual(mockOrders);
    });

    describe('Error Handling', () => {
        it('should handle errors in createOrder', async () => {
            req.body = { productIds: ['507f1f77bcf86cd799439011'], totalAmount: 100 };
            Order.prototype.save = jest.fn().mockRejectedValue(new Error('DB Error'));
            await orderController.createOrder(req, res);
            expect(res.statusCode).toBe(500);
        });

        it('should handle errors in getMyOrders', async () => {
            Order.find.mockImplementation(() => { throw new Error('DB Error'); });
            await orderController.getMyOrders(req, res);
            expect(res.statusCode).toBe(500);
        });
    });
});