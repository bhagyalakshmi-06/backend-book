const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    // 🔐 ROLE-BASED ACCESS
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    // 📞 PROFILE DETAILS
    phone: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },

    education: {
      type: String,
      default: "",
    },

    age: {
      type: Number,
      default: null,
    },

    contactDetails: {
      type: String,
      default: "",
    },

    // ❤️ LIKED BOOKS
    likedBooks: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
