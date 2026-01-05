const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController"); // login/register
const profileController = require("../controllers/userController"); // profile & likes
const { authMiddleware } = require("../middleware/authMiddleware");

// ================= AUTH =================
router.post("/register", authController.registerUser);
router.post("/login", authController.login);

// ================= PROFILE =================
router.get("/profile", authMiddleware, profileController.getProfile);
router.put("/profile", authMiddleware, profileController.updateProfile);

// ================= LIKED BOOKS =================
router.post("/like/:bookId", authMiddleware, profileController.toggleLikeBook);
router.get("/liked", authMiddleware, profileController.getLikedBooks);

module.exports = router;
