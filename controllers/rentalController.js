const Rental = require("../models/Rental");
const Book = require("../models/Book");

// ================= USER =================

// Create rental request
exports.createRentalRequest = async (req, res) => {
  try {
    const { bookId } = req.body;

    const book = await Book.findById(bookId);
    if (!book || !book.available) {
      return res.status(400).json({ message: "Book not available" });
    }

    const rental = new Rental({
      user: req.user._id,
      book: bookId,
      status: "requested",
    });

    await rental.save();

    book.available = false;
    await book.save();

    res.status(201).json(rental);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// My rentals
exports.getMyRentals = async (req, res) => {
  try {
    const rentals = await Rental.find({ user: req.user._id })
      .populate("book");

    res.json(rentals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= ADMIN =================

exports.getAllRentals = async (req, res) => {
  try {
    const rentals = await Rental.find()
      .populate("user", "name email")
      .populate("book");

    res.json(rentals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.approveRental = async (req, res) => {
  try {
    const rental = await Rental.findByIdAndUpdate(
      req.params.id,
      { status: "rented" },
      { new: true }
    );
    res.json(rental);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.rejectRental = async (req, res) => {
  try {
    const rental = await Rental.findById(req.params.id);
    rental.status = "rejected";
    await rental.save();

    await Book.findByIdAndUpdate(rental.book, { available: true });

    res.json(rental);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const rental = await Rental.findById(req.params.id);
    rental.status = "returned";
    rental.returnDate = new Date();
    await rental.save();

    await Book.findByIdAndUpdate(rental.book, { available: true });

    res.json(rental);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};  