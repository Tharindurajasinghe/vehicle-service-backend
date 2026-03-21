const Booking = require("../models/Booking");

// @desc    Create a new booking (customer)
// @route   POST /api/bookings
// @access  Public
const createBooking = async (req, res) => {
  try {
    const { customerName, phone, vehicleNumber, serviceType, date, time, notes } =
      req.body;

    const booking = await Booking.create({
      customerName,
      phone,
      vehicleNumber,
      serviceType,
      date,
      time,
      notes,
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: "Failed to create booking", error: error.message });
  }
};

// @desc    Get all bookings (admin)
// @route   GET /api/bookings
// @access  Private
const getAllBookings = async (req, res) => {
  try {
    const { status, date } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (date) filter.date = date;

    const bookings = await Booking.find(filter).sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch bookings", error: error.message });
  }
};

// @desc    Get a single booking by ID
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch booking", error: error.message });
  }
};

// @desc    Update booking status (admin)
// @route   PUT /api/bookings/:id/status
// @access  Private
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = ["Pending", "Approved", "Completed", "Rejected"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ message: "Failed to update status", error: error.message });
  }
};

// @desc    Delete a booking (admin)
// @route   DELETE /api/bookings/:id
// @access  Private
const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({ message: "Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete booking", error: error.message });
  }
};

// @desc    Get dashboard stats (admin)
// @route   GET /api/bookings/stats
// @access  Private
const getDashboardStats = async (req, res) => {
  try {
    const total = await Booking.countDocuments();
    const pending = await Booking.countDocuments({ status: "Pending" });
    const approved = await Booking.countDocuments({ status: "Approved" });
    const completed = await Booking.countDocuments({ status: "Completed" });
    const rejected = await Booking.countDocuments({ status: "Rejected" });

    // Today's bookings
    const today = new Date().toISOString().split("T")[0];
    const todayCount = await Booking.countDocuments({ date: today });

    res.status(200).json({
      total,
      pending,
      approved,
      completed,
      rejected,
      today: todayCount,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch stats", error: error.message });
  }
};

// @desc    Track bookings by phone number (customer)
// @route   GET /api/bookings/track/:phone
// @access  Public
const trackByPhone = async (req, res) => {
  try {
    const phone = req.params.phone.trim();

    const bookings = await Booking.find({ phone })
      .sort({ createdAt: -1 })
      .select("customerName vehicleNumber serviceType date time status notes createdAt");

    if (bookings.length === 0) {
      return res.status(404).json({ message: "No bookings found for this phone number" });
    }

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Failed to track bookings", error: error.message });
  }
};

module.exports = {
  createBooking,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  deleteBooking,
  getDashboardStats,
  trackByPhone,
};
