const express = require("express");
const router = express.Router();

const rentalController = require("../controllers/rentalController");
const {
  authMiddleware,
  adminMiddleware,
} = require("../middleware/authMiddleware");

// USER
router.post("/", authMiddleware, rentalController.createRentalRequest);
router.get("/my", authMiddleware, rentalController.getMyRentals);

// ADMIN
router.get(
  "/",
  authMiddleware,
  adminMiddleware,
  rentalController.getAllRentals
);

router.put(
  "/:id/approve",
  authMiddleware,
  adminMiddleware,
  rentalController.approveRental
);

router.put(
  "/:id/reject",
  authMiddleware,
  adminMiddleware,
  rentalController.rejectRental
);

router.put(
  "/:id/return",
  authMiddleware,
  adminMiddleware,
  rentalController.returnBook
);

module.exports = router;
