const Doctor = require("../models/Doctor");
const { validationResult } = require("express-validator");

// @desc    Get all doctors (with optional search/filter)
// @route   GET /api/doctors
// @access  Public
const getDoctors = async (req, res) => {
  try {
    const { search, specialization } = req.query;
    let query = { isActive: true };

    if (specialization) {
      query.specialization = { $regex: specialization, $options: "i" };
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { specialization: { $regex: search, $options: "i" } },
      ];
    }

    const doctors = await Doctor.find(query).sort({ createdAt: -1 });
    res.status(200).json({ message: "Doctors fetched successfully", data: doctors });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
};

// @desc    Get single doctor
// @route   GET /api/doctors/:id
// @access  Public
const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor record not found." });
    }
    res.status(200).json({ message: "Doctor fetched successfully", data: doctor });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid doctor ID format." });
    }
    res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
};

// @desc    Create new doctor
// @route   POST /api/doctors
// @access  Private/Admin
const createDoctor = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: "Invalid input data", errors: errors.array() });
  }

  try {
    const existing = await Doctor.findOne({ email: req.body.email });
    if (existing) {
      return res.status(400).json({ message: "A doctor with this email already exists." });
    }

    const doctor = await Doctor.create(req.body);
    res.status(201).json({ message: "Doctor record created successfully", data: doctor });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
};

// @desc    Update doctor (full update)
// @route   PUT /api/doctors/:id
// @access  Private/Admin
const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doctor) {
      return res.status(404).json({ message: "Doctor record not found." });
    }
    res.status(200).json({ message: "Doctor record updated successfully", data: doctor });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid doctor ID format." });
    }
    res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
};

// @desc    Partially update doctor
// @route   PATCH /api/doctors/:id
// @access  Private/Admin
const patchDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, { $set: req.body }, {
      new: true,
      runValidators: true,
    });
    if (!doctor) {
      return res.status(404).json({ message: "Doctor record not found." });
    }
    res.status(200).json({ message: "Doctor record partially updated successfully", data: doctor });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid doctor ID format." });
    }
    res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
};

// @desc    Delete doctor
// @route   DELETE /api/doctors/:id
// @access  Private/Admin
const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor record not found." });
    }
    res.status(200).json({ message: "Doctor record deleted successfully" });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid doctor ID format." });
    }
    res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
};

module.exports = { getDoctors, getDoctorById, createDoctor, updateDoctor, patchDoctor, deleteDoctor };
