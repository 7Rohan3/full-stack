const express = require('express');
const router = express.Router();
const Product = require('../models/PRODUCT');

// 🟢 CREATE a new product
router.post('/', async (req, res) => {
  try {
    const { name, price, category } = req.body;
    const newProduct = new Product({ name, price, category });
    await newProduct.save();
    res.status(201).json({ message: '✅ Product created successfully', product: newProduct });
  } catch (error) {
    res.status(400).json({ message: '❌ Error creating product', error: error.message });
  }
});

// 🔵 READ all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: '❌ Error fetching products', error: error.message });
  }
});

// 🟡 UPDATE a product by ID
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProduct = await Product.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!updatedProduct) return res.status(404).json({ message: '⚠️ Product not found' });
    res.status(200).json({ message: '✅ Product updated successfully', product: updatedProduct });
  } catch (error) {
    res.status(400).json({ message: '❌ Error updating product', error: error.message });
  }
});

// 🔴 DELETE a product by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);
    if (!deletedProduct) return res.status(404).json({ message: '⚠️ Product not found' });
    res.status(200).json({ message: '🗑️ Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: '❌ Error deleting product', error: error.message });
  }
});

module.exports = router;
