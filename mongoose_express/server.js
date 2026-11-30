// Mongoose - Express App

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 8000;
const MONGO_URI = process.env.MONGO_URI;

const app = express();


// Middleware
app.use(express.json());


// Establishing connection with MongoDB
if (MONGO_URI) {
  mongoose.connect(MONGO_URI)
    .then(() => {

      console.log("Connected to MongoDB");

    })
    .catch((err) => {

      console.log("problem while connecting to MongoDB", err);

    });
} else {
  console.warn("MONGO_URI is not set; skipping MongoDB connection");
}


// Movie Schema
const movieSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  director: String,

  category: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true
  }

});


// Movie Model
const Movie = mongoose.model("Movie", movieSchema);


// CREATE MOVIE
app.post("/api/v1/movies", (req, res) => {

  const newMovie = new Movie(req.body);

  newMovie.save()
    .then((result) => {

      res.status(201).json({
        message: "Movie Created Successfully",
        data: result
      });

    })
    .catch((err) => {

      res.status(400).json({
        message: err.message
      });

    });

});


// READ ALL MOVIES
app.get("/api/v1/movies", (req, res) => {

  const { category } = req.query;

  const filter = category ? { category } : {};

  Movie.find(filter)
    .then((result) => {

      res.status(200).json({
        message: "Movies retrieved successfully",
        data: result
      });

    })
    .catch((err) => {

      res.status(500).json({
        message: err.message
      });

    });

});


// READ MOVIE BY ID
app.get("/api/v1/movies/:id", (req, res) => {

  const { id } = req.params;

  Movie.findById(id)
    .then((result) => {

      if (!result) {

        return res.status(404).json({
          message: "Movie not found"
        });

      }

      res.status(200).json({
        message: "Movie retrieved successfully",
        data: result
      });

    })
    .catch((err) => {

      res.status(400).json({
        message: err.message
      });

    });

});


// UPDATE MOVIE
app.put("/api/v1/movies/:id", (req, res) => {

  const { id } = req.params;

  const updateData = req.body;

  Movie.findByIdAndUpdate(
    id,
    updateData,
    {
      new: true,
      runValidators: true
    }
  )
    .then((result) => {

      if (!result) {

        return res.status(404).json({
          message: "Movie not found"
        });

      }

      res.status(200).json({
        message: "Movie updated successfully",
        data: result
      });

    })
    .catch((err) => {

      res.status(400).json({
        message: err.message
      });

    });

});


// DELETE MOVIE
app.delete("/api/v1/movies/:id", (req, res) => {

  const { id } = req.params;

  Movie.findByIdAndDelete(id)
    .then((result) => {

      if (!result) {

        const err = new Error("Movie not found");

        err.status = 404;

        throw err;

      }

      res.status(200).json({
        message: "Movie deleted successfully",
        data: result
      });

    })
    .catch((err) => {

      res.status(err.status || 500).json({
        message: err.message || "Internal server error"
      });

    });

});


// 404 ERROR HANDLER
app.use((req, res) => {

  res.status(404);

  res.json({
    message: "Route not found"
  });

});


// GENERAL ERROR HANDLER
app.use((err, req, res, next) => {

  const status = err.status || 500;

  const message = err.message || "Internal server error";

  res.status(status);

  res.json({
    message: message
  });

});

export default app;
// START SERVER
app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});