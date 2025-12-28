const express = require('express');
const router = express.Router();
const Product=require('../models/product'); // Import your model
const { default: mongoose } = require('mongoose');
//get uding find
router.get('/', async(req, res) => {
    try{
        const products=await Product.find()
        res.status(200).json({message:"Product details recieved",data:products})
    }
    catch(error){
        console.log(error)
        res.status(200).json({error:error.message})
    }
});

router.post('/', async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: "Product details are empty" });
        }

        const { name, price, image, description } = req.body;

        const product = new Product({
            name,
            price,
            description,
            image
        });

        await product.save();

        res.status(201).json({ message: "Product added", data: product });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});
//get using id
router.get('/:id', async (req, res) => {
    try {
        const productId = req.params.id;  // get ID from URL

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.status(200).json({ message: "Product found", data: product });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
});
//update
router.patch('/:id', async (req, res) => {
    try {
        const productId = req.params.id;  // get ID from URL
        // if(!mongoose.Types.ObjectId.isValid(productId)){
        //     return res.status(400).json({error:"Invalid product id"})
        // }
        if (!req.body) {
            return res.json({ message: "Product deatils are required" });
        }
        const product = await Product.findByIdAndUpdate(productId,req.body,{new:true});
        res.status(200).json({ message: "Product details updated", updatedProduct:product });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
});
//delete
router.delete('/:id', async (req, res) => {
    try {
        const productId = req.params.id;  // get ID from URL

        const product = await Product.findByIdAndDelete(productId);

        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.status(200).json({ message: "Product deleted" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
});
module.exports = router;