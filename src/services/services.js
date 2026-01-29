import Book from "../models/book.model.js"; // Mongoose model

class BookService {
  async getAll() {
    return Book.find();
  }

  async getById(bookId) {
    return Book.findOne({ book_id: bookId });
  }

  async getByCategory(category) {
    return Book.find({
      category: new RegExp(`^${category}$`, "i"), // case-insensitive
    });
  }

  async add(book) {
    // Auto-generate book_id
    const lastBook = await Book.findOne().sort({ book_id: -1 });
    const nextId = lastBook ? lastBook.book_id + 1 : 1;

    const newBook = new Book({ book_id: nextId, ...book });
    return newBook.save();
  }

  async update(bookId, data) {
    return Book.findOneAndUpdate({ book_id: bookId }, data, { new: true });
  }

  async delete(bookId) {
    return Book.findOneAndDelete({ book_id: bookId });
  }
}

export default new BookService();
