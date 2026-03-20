const ServiceCategory = require("../models/ServiceCategory");

// @desc    Get all service categories
// @route   GET /api/services
// @access  Public
const getAllServices = async (req, res) => {
  try {
    const services = await ServiceCategory.find().sort({ name: 1 });
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch services", error: error.message });
  }
};

// @desc    Create a service category (admin)
// @route   POST /api/services
// @access  Private
const createService = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Service name is required" });
    }

    const service = await ServiceCategory.create({ name, description });
    res.status(201).json(service);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Service category already exists" });
    }
    res.status(500).json({ message: "Failed to create service", error: error.message });
  }
};

// @desc    Delete a service category (admin)
// @route   DELETE /api/services/:id
// @access  Private
const deleteService = async (req, res) => {
  try {
    const service = await ServiceCategory.findByIdAndDelete(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.status(200).json({ message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete service", error: error.message });
  }
};

module.exports = { getAllServices, createService, deleteService };
