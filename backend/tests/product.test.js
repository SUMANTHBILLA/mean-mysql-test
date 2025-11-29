const productController = require('../controllers/product.controller');
const httpMocks = require('node-mocks-http');
const Product = require('../models/product.model');

jest.mock('../models/product.model');

describe('Product Controller Unit Tests', () => {
    let req, res;

    beforeEach(() => {
        req = httpMocks.createRequest();
        res = httpMocks.createResponse();
        jest.spyOn(console, 'error').mockImplementation(() => { });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('should return all products', async () => {
        const mockProducts = [{ name: 'P1', price: 100 }, { name: 'P2', price: 200 }];
        // Mock find().sort() chain
        Product.find.mockReturnValue({
            sort: jest.fn().mockResolvedValue(mockProducts)
        });

        await productController.getAllProducts(req, res);

        expect(res.statusCode).toBe(200);
        expect(res._getJSONData()).toEqual(mockProducts);
    });

    it('should create a product', async () => {
        req.body = { name: 'New Product', price: 150 };
        const savedProduct = { ...req.body, _id: '123' };

        // Mock constructor and save method
        Product.mockImplementation(() => ({
            save: jest.fn().mockResolvedValue(savedProduct)
        }));

        await productController.createProduct(req, res);

        expect(res.statusCode).toBe(201);
        expect(res._getJSONData()).toEqual(savedProduct);
    });

    it('should get product by id', async () => {
        req.params.id = '507f1f77bcf86cd799439011';
        const mockProduct = { _id: req.params.id, name: 'P1' };
        Product.findById.mockResolvedValue(mockProduct);

        await productController.getProductById(req, res);

        expect(res.statusCode).toBe(200);
        expect(res._getJSONData()).toEqual(mockProduct);
    });

    it('should return 404 if product not found', async () => {
        req.params.id = '507f1f77bcf86cd799439011';
        Product.findById.mockResolvedValue(null);

        await productController.getProductById(req, res);

        expect(res.statusCode).toBe(404);
    });

    it('should update a product', async () => {
        req.params.id = '507f1f77bcf86cd799439011';
        req.body = { name: 'Updated' };
        const updatedProduct = { _id: req.params.id, name: 'Updated' };
        Product.findByIdAndUpdate.mockResolvedValue(updatedProduct);

        await productController.updateProduct(req, res);

        expect(res.statusCode).toBe(200);
        expect(res._getJSONData()).toEqual(updatedProduct);
    });

    it('should delete a product', async () => {
        req.params.id = '507f1f77bcf86cd799439011';
        Product.findByIdAndDelete.mockResolvedValue({ _id: req.params.id });

        await productController.deleteProduct(req, res);

        expect(res.statusCode).toBe(200);
        expect(res._getJSONData()).toEqual({ message: 'Deleted successfully' });
    });

    describe('Error Handling', () => {
        it('should handle errors in createProduct', async () => {
            req.body = { name: 'P1', price: 10 };
            Product.mockImplementation(() => ({
                save: jest.fn().mockRejectedValue(new Error('DB Error'))
            }));
            await productController.createProduct(req, res);
            expect(res.statusCode).toBe(500);
        });

        it('should handle errors in getAllProducts', async () => {
            Product.find.mockImplementation(() => { throw new Error('DB Error'); });
            await productController.getAllProducts(req, res);
            expect(res.statusCode).toBe(500);
        });

        it('should handle errors in getProductById', async () => {
            req.params.id = '507f1f77bcf86cd799439011';
            Product.findById.mockRejectedValue(new Error('DB Error'));
            await productController.getProductById(req, res);
            expect(res.statusCode).toBe(500);
        });

        it('should handle errors in updateProduct', async () => {
            req.params.id = '507f1f77bcf86cd799439011';
            Product.findByIdAndUpdate.mockRejectedValue(new Error('DB Error'));
            await productController.updateProduct(req, res);
            expect(res.statusCode).toBe(500);
        });

        it('should handle errors in deleteProduct', async () => {
            req.params.id = '507f1f77bcf86cd799439011';
            Product.findByIdAndDelete.mockRejectedValue(new Error('DB Error'));
            await productController.deleteProduct(req, res);
            expect(res.statusCode).toBe(500);
        });
    });
});
