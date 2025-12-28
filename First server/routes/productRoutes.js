const express = require('express');
const router = express.Router();
const productlist = require('../products');  // Array of products

// -------------------------------------------------------
// ADD NEW PRODUCT (AUTO ID)  --> POST /products
// -------------------------------------------------------
router.post('/', (req, res) => {
    try {
        const { name, price, image } = req.body;

        // Validation
        if (!name || !price) {
            return res.status(400).json({ error: "name and price are required" });
        }

        // Generate new ID automatically
        const newID = productlist.length > 0
            ? Math.max(...productlist.map(p => p.id)) + 1
            : 1;

        const newProduct = {
            id: newID,
            name,
            price,
            image: image || ""
        };

        productlist.push(newProduct);

        res.status(201).json({
            message: "Product added successfully",
            product: newProduct
        });
    } 
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// -------------------------------------------------------
// GET PRODUCT BY ID --> GET /products/:id
// -------------------------------------------------------
router.get('/:id', (req, res) => {
    try {
        const productID = parseFloat(req.params.id);
        const product = productlist.find(prod => prod.id === productID);

        if (!product) {
            return res.status(404).json({ error: "Product not available" });
        }

        res.status(200).json({ product });
    } 
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// -------------------------------------------------------
// UPDATE PRODUCT --> PATCH /products/:id
// -------------------------------------------------------
router.patch('/:id', (req, res) => {
    try {
        const productID = parseFloat(req.params.id);
        const product = productlist.find(prod => prod.id === productID);

        if (!product) {
            return res.status(404).json({ error: "Product not available" });
        }

        const { name, price, image } = req.body;

        if (name !== undefined) product.name = name;
        if (price !== undefined) product.price = price;
        if (image !== undefined) product.image = image;

        res.status(200).json({
            message: "Product updated successfully",
            product
        });
    } 
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// -------------------------------------------------------
// DELETE PRODUCT --> DELETE /products/:id
// -------------------------------------------------------
router.delete('/:id', (req, res) => {
    try {
        const productID = parseFloat(req.params.id);
        const index = productlist.findIndex(prod => prod.id === productID);

        if (index === -1) {
            return res.status(404).json({ error: "Product not available" });
        }

        productlist.splice(index, 1);

        res.status(200).json({ message: "Product deleted successfully" });
    } 
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// -------------------------------------------------------
module.exports = router;
