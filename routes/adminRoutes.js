const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");

// ================= USERS =================
router.get("/users", authMiddleware, adminMiddleware, adminController.getUsers);
router.get("/users/:id/rentals", authMiddleware, adminMiddleware, adminController.getUserRentals);
router.get("/users/:id/likes", authMiddleware, adminMiddleware, adminController.getUserLikes);
router.delete("/users/:id", authMiddleware, adminMiddleware, adminController.deleteUser);

// ================= BOOKS =================
router.get("/books", authMiddleware, adminMiddleware, adminController.getBooks);
router.post("/books", authMiddleware, adminMiddleware, adminController.addBook);
router.put("/books/:id", authMiddleware, adminMiddleware, adminController.updateBookStatus);
router.delete("/books/:id", authMiddleware, adminMiddleware, adminController.deleteBook);

module.exports = router;
