const authController = require('../controllers/auth.controller');
const httpMocks = require('node-mocks-http');
const User = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

jest.mock('../models/user.model');
jest.mock('bcrypt');
jest.mock('jsonwebtoken');

describe('Auth Controller Unit Tests', () => {
    let req, res;

    beforeEach(() => {
        req = httpMocks.createRequest();
        res = httpMocks.createResponse();
        jest.spyOn(console, 'error').mockImplementation(() => { });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('register', () => {
        it('should return 400 if fields are missing', async () => {
            req.body = { username: 'test' }; // Missing email/password
            await authController.register(req, res);
            expect(res.statusCode).toBe(400);
        });

        it('should return 201 and create user', async () => {
            req.body = { username: 'test', email: 'test@test.com', password: 'pass' };
            User.findOne.mockReturnValue(Promise.resolve(null)); // No existing user
            bcrypt.hash.mockReturnValue(Promise.resolve('hashedPass'));
            User.create.mockReturnValue(Promise.resolve({ id: 1, username: 'test', email: 'test@test.com' }));

            await authController.register(req, res);
            expect(res.statusCode).toBe(201);
        });
    });

    describe('login', () => {
        it('should return 401 for invalid credentials', async () => {
            req.body = { username: 'test', password: 'wrong' };
            User.findOne.mockReturnValue(Promise.resolve({ id: 1, password: 'hashed' }));
            bcrypt.compare.mockReturnValue(Promise.resolve(false));

            await authController.login(req, res);
            expect(res.statusCode).toBe(401);
        });

        it('should return 200 and token for valid credentials', async () => {
            req.body = { username: 'test', password: 'correct' };
            User.findOne.mockReturnValue(Promise.resolve({ id: 1, password: 'hashed' }));
            bcrypt.compare.mockReturnValue(Promise.resolve(true));
            jwt.sign.mockReturnValue('fake-token');

            await authController.login(req, res);
            expect(res.statusCode).toBe(200);
            expect(res._getJSONData()).toEqual({ token: 'fake-token' });
        });

        it('should handle server errors', async () => {
            req.body = { username: 'test', password: 'correct' };
            User.findOne.mockRejectedValue(new Error('DB Error'));

            await authController.login(req, res);
            expect(res.statusCode).toBe(500);
        });
    });

    describe('register error handling', () => {
        it('should handle server errors', async () => {
            req.body = { username: 'test', email: 'test@test.com', password: 'pass' };
            User.findOne.mockRejectedValue(new Error('DB Error'));

            await authController.register(req, res);
            expect(res.statusCode).toBe(500);
        });
    });
});
