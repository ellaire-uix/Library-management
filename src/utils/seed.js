import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Book from "../models/schema";

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/library-management")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Read JSON file (absolute path = safer)
const booksPath = path.join(__dirname, "../data/books.json");
let booksData = JSON.parse(fs.readFileSync(booksPath, "utf-8"));

// Convert publish_date to Date
booksData = booksData.map((book) => ({
  ...book,
  publish_date: book.publish_date ? new Date(book.publish_date) : null,
}));

// Insert into database
Book.insertMany(booksData)
  .then(() => {
    console.log("Books imported successfully");
    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("Error importing books:", err);
    mongoose.connection.close();
  });
