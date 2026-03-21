const express = require("express");
const router = express.Router();
const {
  createBooking,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  deleteBooking,
  getDashboardStats,
  trackByPhone,
} = require("../controllers/bookingController");
const { protect } = require("../middleware/authMiddleware");

// Stats and track routes must come before /:id to avoid conflict
router.get("/stats", protect, getDashboardStats);
router.get("/track/:phone", trackByPhone);  // Public - customer tracking

router.post("/", createBooking);               // Public - customer submits booking
router.get("/", protect, getAllBookings);       // Private - admin views all
router.get("/:id", protect, getBookingById);   // Private - admin views one
router.put("/:id/status", protect, updateBookingStatus); // Private - admin updates status
router.delete("/:id", protect, deleteBooking); // Private - admin deletes

module.exports = router;
