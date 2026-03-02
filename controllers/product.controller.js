import { get } from "mongoose";
import Product from "../models/product.model.js";

// Create a new product
export const createProduct = async (req, res) => {
    const { name, description, price, imageUrl } = req.body;
    if (!name || !description || !price || !imageUrl) {
        return res.status(400).json({ success: false, message: "Please provide all fields" });
    }
    try {
        const newProduct = new Product({ name, description, price, imageUrl });
        await newProduct.save();
        res.status(201).json({ success: true, data: newProduct, message: "Product Create Successfully" });
    } catch (error) {
        console.error("Error in Create product:", error.message);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};



export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};



export const updateProduct = async (req, res) => {
    try {
        // Fix: Extract id from req.params directly
        const { id } = req.params;

        // Validate ID exists
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Product ID is required"
            });
        }

        // Update product and return updated document
        const product = await Product.findByIdAndUpdate(id,
            req.body,
            {
                new: true,  // Return updated document
                runValidators: true  // Run schema validation
            }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            data: product,
            message: "Product updated successfully"
        });
    } catch (error) {
        console.error('Update product error:', error);
        res.status(500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};


export const deleteProduct = async (req, res) => {
    try {
        // Fix: Extract id from req.params directly (not req.params.id)
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Product ID is required"
            });
        }

        // Delete product by ID and check if it existed
        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });
    }
    catch (error) {
        console.error('Delete product failed:', error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
