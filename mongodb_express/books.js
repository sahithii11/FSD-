
import express from "express";
import { MongoClient } from "mongodb";

const app = express();
app.use(express.json());

const Mongo_URL = process.env.MONGO_URI || "mongodb://localhost:27017";
const dbName = "books";

let db;

// Connect to MongoDB
async function connectDB() {
    try {
        const client = new MongoClient(Mongo_URL);
        await client.connect();

        db = client.db(dbName);

        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error);
        process.exit(1);
    }
}

// CREATE - Add a book
app.post("/api/v1/books", async (req, res) => {
    try {
        const { id, title, author, category, price } = req.body;

        if (!Number.isInteger(id)) {
            return res.status(400).json({
                message: "Numeric ID is required"
            });
        }

        const existingBook = await db.collection("books").findOne({ id });

        if (existingBook) {
            return res.status(409).json({
                message: "Book ID already exists"
            });
        }

        const book = { id, title, author, category, price };

        await db.collection("books").insertOne(book);

        res.status(201).json({
            message: "Book created successfully",
            book
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ - Get all books
app.get("/api/v1/books", async (req, res) => {
    try {
        const books = await db.collection("books")
            .find({}, { projection: { _id: 0 } })
            .toArray();

        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ - Get a book by numeric ID
app.get("/api/v1/books/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({
                message: "Invalid book ID"
            });
        }

        const book = await db.collection("books").findOne(
            { id },
            { projection: { _id: 0 } }
        );

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE - Update a book by numeric ID
app.put("/api/v1/books/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({
                message: "Invalid book ID"
            });
        }

        const { title, author, category, price } = req.body;

        const result = await db.collection("books").updateOne(
            { id },
            {
                $set: {
                    title,
                    author,
                    category,
                    price
                }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.json({
            message: "Book updated successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE - Delete a book by numeric ID
app.delete("/api/v1/books/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({
                message: "Invalid book ID"
            });
        }

        const result = await db.collection("books").deleteOne({ id });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.json({
            message: "Book deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Start server after connecting to MongoDB
async function startServer() {
    await connectDB();

    const PORT = process.env.PORT || 8000;
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

startServer();
