import express from "express";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Authentication and Todo API is running");
});

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/todos", todoRoutes);

const PORT = process.env.PORT || 9000;

await connectDB();

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});