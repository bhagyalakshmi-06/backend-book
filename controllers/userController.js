const User = require("../models/User");
const Book = require("../models/Book");

// ================= PROFILE =================

// Get logged-in user profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password").populate("likedBooks");

    res.json({
      user,
      likedCount: user.likedBooks.length,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update profile
exports.updateProfile = async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      req.body,
      { new: true }
    ).select("-password");

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: "Update failed" });
  }
};

// ================= ❤️ LIKE / UNLIKE =================
exports.toggleLikeBook = async (req, res) => {
  try {
    const { bookId } = req.params;
    const user = await User.findById(req.user._id);

    const alreadyLiked = user.likedBooks.some((id) => id.toString() === bookId);
    if (alreadyLiked) {
      user.likedBooks.pull(bookId);
    } else {
      user.likedBooks.push(bookId);
    }

    await user.save();

    res.json({
      message: alreadyLiked ? "Book unliked" : "Book liked",
      likedBooks: user.likedBooks,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= ❤️ GET LIKED BOOKS =================
exports.getLikedBooks = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("likedBooks");
    res.json(user.likedBooks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
