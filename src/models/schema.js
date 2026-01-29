import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  book_id: {
    type: Number,
    required: false,
  },
  book_name: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: false,
  },
  author: {
    type: String,
    required: false,
  },
  publish_date: {
    type: Date,
    required: false,
  },
  language: {
    type: String,
    required: false,
  },
  pages: {
    type: Number,
    required: false,
  },
  availability: {
    type: Boolean,
    required: false,
  },
  title: {
    type: String,
    required: false,
  },
  rating: {
    type: Number,
    required: false,
  },
  format: {
    type: String,
    required: false,
  },
});

const Book = mongoose.model("Book", bookSchema);

export default Book;
