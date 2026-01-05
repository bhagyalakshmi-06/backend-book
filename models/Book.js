const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    author: {
      type: String,
      required: true,
      trim: true,
    },

    year: {
      type: Number,
    },

    genre: {
      type: String,
    },

    // ✅ ISBN (can be auto-generated if not provided)
    isbn: {
      type: String,
      unique: true,
      required: true,
    },

    // ✅ IMAGE URL
    image: {
      type: String,
      default: "",
    },

    available: {
      type: Boolean,
      default: true,
    },

    rentedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    rentedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
