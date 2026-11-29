import express from "express";
import Product from "../models/product.js";

const router = express.Router();

// Display all products
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.render("product", { products });
    } catch (error) {
        res.status(500).send("Error fetching products");
    }
});

// Display add product form
router.get("/products/add", (req, res) => {
    res.render("productform", {
        error: null,
        product: {}
    });
});

// Add product
router.post("/products", async (req, res) => {
    try {
        const { name, price, quantity, description } = req.body;

        if (
            !name?.trim() ||
            price === "" ||
            quantity === "" ||
            !Number.isFinite(Number(price)) ||
            !Number.isInteger(Number(quantity)) ||
            Number(price) < 0 ||
            Number(quantity) < 0
        ) {
            return res.status(400).render("productform", {
                error: "Please enter valid product details",
                product: req.body
            });
        }

        await Product.create({
            name: name.trim(),
            price: Number(price),
            quantity: Number(quantity),
            description: description?.trim() || ""
        });

        res.redirect("/");
    } catch (error) {
        res.status(500).send("Error adding product");
    }
});

// Display edit form
router.get("/products/edit/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).send("Product not found");
        }

        res.render("editproduct", {
            product,
            error: null
        });
    } catch (error) {
        res.status(400).send("Invalid product ID");
    }
});

// Update product
router.post("/products/update/:id", async (req, res) => {
    try {
        const { name, price, quantity, description } = req.body;

        if (
            !name?.trim() ||
            price === "" ||
            quantity === "" ||
            !Number.isFinite(Number(price)) ||
            !Number.isInteger(Number(quantity)) ||
            Number(price) < 0 ||
            Number(quantity) < 0
        ) {
            const product = {
                _id: req.params.id,
                ...req.body
            };

            return res.status(400).render("editproduct", {
                product,
                error: "Please enter valid product details"
            });
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            {
                name: name.trim(),
                price: Number(price),
                quantity: Number(quantity),
                description: description?.trim() || ""
            },
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).send("Product not found");
        }

        res.redirect("/");
    } catch (error) {
        res.status(400).send("Error updating product");
    }
});

// Delete product
router.post("/products/delete/:id", async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);

        if (!deletedProduct) {
            return res.status(404).send("Product not found");
        }

        res.redirect("/");
    } catch (error) {
        res.status(400).send("Error deleting product");
    }
});

export default router;