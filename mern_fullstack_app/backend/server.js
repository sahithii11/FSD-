import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";

import Post from "./models/Post.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// MongoDB connection
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error);
    });

// Create a post
app.post("/api/v1/posts", async (req, res) => {
    try {
        const { title, content } = req.body;

        const post = new Post({
            title,
            content
        });

        await post.save();

        res.status(201).json({
            message: "Post created successfully",
            data: post
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get all posts
app.get("/api/v1/posts", async (req, res) => {
    try {
        const posts = await Post.find();

        res.status(200).json({
            message: "Posts retrieved successfully",
            data: posts
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get one post
app.get("/api/v1/posts/:id", async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.status(200).json({
            message: "Post retrieved successfully",
            data: post
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Update a post
app.put("/api/v1/posts/:id", async (req, res) => {
    try {
        const { title, content } = req.body;

        const post = await Post.findByIdAndUpdate(
            req.params.id,
            { title, content },
            { new: true, runValidators: true }
        );

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.status(200).json({
            message: "Post updated successfully",
            data: post
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Delete a post
app.delete("/api/v1/posts/:id", async (req, res) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.status(200).json({
            message: "Post deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});