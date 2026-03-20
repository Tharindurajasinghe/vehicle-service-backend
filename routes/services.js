const express = require("express");
const router = express.Router();
const {
  getAllServices,
  createService,
  deleteService,
} = require("../controllers/serviceController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", getAllServices);              // Public - used in booking form dropdown
router.post("/", protect, createService);    // Private - admin adds category
router.delete("/:id", protect, deleteService); // Private - admin deletes category

module.exports = router;
