const User = require("../models/User");
const Book = require("../models/Book");
const Rental = require("../models/Rental");

// 🔹 AUTO ISBN GENERATOR
const generateISBN = () => "ISBN-" + Date.now();

// ================= ADMIN LOGIN =================
// We already use unified login in authController, so adminController does not need a separate login

// ================= USERS =================

// GET all users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET user rentals
exports.getUserRentals = async (req, res) => {
  try {
    const rentals = await Rental.find({ user: req.params.id }).populate("book");
    res.json(rentals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET user liked books
exports.getUserLikes = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate("likedBooks");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user.likedBooks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE user
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= BOOKS =================

// GET all books
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD book
exports.addBook = async (req, res) => {
  try {
    const { title, author, genre, year, image, available, isbn } = req.body;

    if (!title || !author)
      return res.status(400).json({ message: "Title and Author required" });

    const book = new Book({
      title,
      author,
      genre,
      year,
      image: image || "",
      available: available !== undefined ? available : true,
      isbn: isbn || generateISBN(),
    });

    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE book
exports.updateBookStatus = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE book
exports.deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
