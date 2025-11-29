const Product = require('../models/product.model');
const mongoose = require('mongoose');

async function createProduct(req, res) {
    const { name, price, description } = req.body;
    if (!name || price === undefined) return res.status(400).json({ message: 'name and price required' });

    try {
        const p = new Product({ name, price, description });
        const saved = await p.save();
        return res.status(201).json(saved);
    } catch (err) {
        console.error('createProduct error', err);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function getAllProducts(req, res) {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        return res.json(products);
    } catch (err) {
        console.error('getAllProducts error', err);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function getProductById(req, res) {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid product id' });

    try {
        const product = await Product.findById(id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        return res.json(product);
    } catch (err) {
        console.error('getProductById error', err);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function updateProduct(req, res) {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid product id' });

    try {
        const updateData = req.body;
        const product = await Product.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
        if (!product) return res.status(404).json({ message: 'Product not found' });
        return res.json(product);
    } catch (err) {
        console.error('updateProduct error', err);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function deleteProduct(req, res) {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid product id' });

    try {
        const product = await Product.findByIdAndDelete(id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        return res.json({ message: 'Deleted successfully' });
    } catch (err) {
        console.error('deleteProduct error', err);
        return res.status(500).json({ message: 'Server error' });
    }
}

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
};