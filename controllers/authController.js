const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// @desc    Login admin
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Please provide username and password" });
    }

    // Find user by username
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Check password using model method (OOP: behaviour on the model)
    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.status(200).json({
      _id: user._id,
      username: user.username,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Seed default admin (run once)
// @route   POST /api/auth/seed
// @access  Public (disable after first run)
const seedAdmin = async (req, res) => {
  try {
    const exists = await User.findOne({ username: "admin" });
    if (exists) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const admin = await User.create({
      username: "admin",
      password: "admin123",
    });

    res.status(201).json({ message: "Admin created", username: admin.username });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { login, seedAdmin };
