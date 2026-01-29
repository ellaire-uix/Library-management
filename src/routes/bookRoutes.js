import express from "express";
import Book from "../models/schema.js";
import {
  generateBooksPage,
  generateSingleBookPage,
} from "../views/htmlTemplates.js";
import { bookMiddleware } from "../middleware/bookMiddleware.js";

const router = express.Router();

//middleware
router.get("/search", bookMiddleware, async (req, res) => {
  const q = req.searchedValue.trim(); // remove extra spaces

  try {
    let books;

    if (q) {
      // Only search if query is provided
      books = await Book.find({
        $or: [
          { book_name: { $regex: q, $options: "i" } },
          { author: { $regex: q, $options: "i" } },
          { category: { $regex: q, $options: "i" } },
        ],
      });
    } else {
      // If query is empty, show all books
      books = await Book.find({});
    }

    if (!books.length) {
      return res.send(
        q
          ? `<h1>No books found for "${q}"</h1>`
          : "<h1>No books available in the database</h1>",
      );
    }

    const html = books
      .map(
        (b) => `
      <div style="margin-bottom:20px; border-bottom:1px solid #ccc; padding-bottom:10px;">
        <h3>${b.book_name} by ${b.author}</h3>
        <p>Category: ${b.category}</p>
        <p>Published: ${b.publish_date}</p>
        <p>Language: ${b.language}, Pages: ${b.pages}</p>
        <p>Format: ${b.format}, Rating: ${b.rating}</p>
      </div>
    `,
      )
      .join("");

    res.send(
      `<h1>${q ? `Search results for "${q}"` : "All Books"}:</h1>${html}`,
    );
  } catch (err) {
    console.error(err);
    res.status(500).send("<h1>Server error while searching books</h1>");
  }
});

// GET all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.send(generateBooksPage("All Books", books));
  } catch (err) {
    res.status(500).send("<h1>Server error while fetching books</h1>");
  }
});

// GET books by category
router.get("/category/:category", async (req, res) => {
  try {
    const books = await Book.find({ category: req.params.category });

    if (!books.length) {
      return res
        .status(404)
        .send(`<h1>No books found in category "${req.params.category}"</h1>`);
    }

    res.send(
      generateBooksPage(`Books in Category: ${req.params.category}`, books),
    );
  } catch (err) {
    res.status(500).send("<h1>Server error while fetching category</h1>");
  }
});

// GET book by ID
router.get("/:id", async (req, res) => {
  const bookId = Number(req.params.id);

  if (Number.isNaN(bookId)) {
    return res.status(400).send("<h1>Invalid book ID</h1>");
  }

  try {
    const book = await Book.findOne({ book_id: bookId });

    if (!book) {
      return res.status(404).send(`<h1>Book with ID ${bookId} not found</h1>`);
    }

    res.send(generateSingleBookPage(book));
  } catch (err) {
    res.status(500).send("<h1>Server error while fetching book</h1>");
  }
});

// POST new book
router.post("/", async (req, res) => {
  const { book_name, category } = req.body;

  if (!book_name || !category) {
    return res.status(400).json({ message: "book_name and category required" });
  }

  try {
    const lastBook = await Book.findOne().sort({ book_id: -1 });
    const nextId = lastBook ? lastBook.book_id + 1 : 1;

    const book = new Book({ book_id: nextId, ...req.body });
    await book.save();

    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: "Error adding book", error: err.message });
  }
});

// PUT update book (replace entire document)
router.put("/:id", async (req, res) => {
  const bookId = Number(req.params.id);

  try {
    const updated = await Book.findOneAndReplace(
      { book_id: bookId },
      { book_id: bookId, ...req.body },
      { new: true },
    );

    if (!updated) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(updated);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error updating book", error: err.message });
  }
});

// PATCH update book (partial update)
router.patch("/:id", async (req, res) => {
  const bookId = Number(req.params.id);

  try {
    const updated = await Book.findOneAndUpdate({ book_id: bookId }, req.body, {
      new: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(updated);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error updating book", error: err.message });
  }
});

// DELETE book
router.delete("/:id", async (req, res) => {
  const bookId = Number(req.params.id);

  try {
    const deleted = await Book.findOneAndDelete({ book_id: bookId });

    if (!deleted) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json({ message: "Book deleted", book: deleted });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error deleting book", error: err.message });
  }
});

export default router;
