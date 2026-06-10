const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const { validationResult } = require("express-validator");

// @desc    Get all appointments (admin) or own appointments (patient)
// @route   GET /api/appointments
// @access  Private
const getAppointments = async (req, res) => {
  try {
    const { status, date } = req.query;
    let query = {};

    if (req.user.role !== "admin") {
      query.patient = req.user._id;
    }
    if (status) query.status = status;
    if (date) query.date = date;

    const appointments = await Appointment.find(query)
      .populate("patient", "name email phone")
      .populate("doctor", "name specialization fee")
      .sort({ date: -1, time: -1 });

    res.status(200).json({ message: "Appointments fetched successfully", data: appointments });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
};

// @desc    Get single appointment
// @route   GET /api/appointments/:id
// @access  Private
const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate("patient", "name email phone")
      .populate("doctor", "name specialization fee phone");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment record not found." });
    }

    // Patients can only view their own appointments
    if (req.user.role !== "admin" && appointment.patient._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied. You can only view your own appointments." });
    }

    res.status(200).json({ message: "Appointment fetched successfully", data: appointment });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid appointment ID format." });
    }
    res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
};

// @desc    Book a new appointment
// @route   POST /api/appointments
// @access  Private
const createAppointment = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: "Invalid input data", errors: errors.array() });
  }

  const { doctor, date, time, reason, notes } = req.body;

  try {
    // Check if doctor exists
    const doctorExists = await Doctor.findById(doctor);
    if (!doctorExists) {
      return res.status(404).json({ message: "Doctor not found." });
    }

    // Check for conflicting appointment
    const conflict = await Appointment.findOne({ doctor, date, time });
    if (conflict) {
      return res.status(400).json({ message: "This time slot is already booked. Please choose another time." });
    }

    // Prevent patient from double-booking same date/time
    const patientConflict = await Appointment.findOne({ patient: req.user._id, date, time });
    if (patientConflict) {
      return res.status(400).json({ message: "You already have an appointment at this time." });
    }

    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor,
      date,
      time,
      reason,
      notes,
    });

    const populated = await appointment.populate([
      { path: "patient", select: "name email phone" },
      { path: "doctor", select: "name specialization fee" },
    ]);

    res.status(201).json({ message: "Appointment booked successfully", data: populated });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "This time slot is already booked. Please choose another time." });
    }
    res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
};

// @desc    Update appointment (full update - admin)
// @route   PUT /api/appointments/:id
// @access  Private/Admin
const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("patient", "name email").populate("doctor", "name specialization");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment record not found." });
    }

    res.status(200).json({ message: "Appointment updated successfully", data: appointment });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid appointment ID format." });
    }
    res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
};

// @desc    Update appointment status (partial)
// @route   PATCH /api/appointments/:id
// @access  Private
const patchAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: "Appointment record not found." });
    }

    // Patients can only cancel their own appointments
    if (req.user.role !== "admin") {
      if (appointment.patient.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Access denied." });
      }
      if (req.body.status && req.body.status !== "cancelled") {
        return res.status(403).json({ message: "Patients can only cancel appointments." });
      }
    }

    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    ).populate("patient", "name email").populate("doctor", "name specialization");

    res.status(200).json({ message: "Appointment updated successfully", data: updated });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid appointment ID format." });
    }
    res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
};

// @desc    Delete appointment
// @route   DELETE /api/appointments/:id
// @access  Private
const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: "Appointment record not found." });
    }

    // Patients can only delete their own pending appointments
    if (req.user.role !== "admin") {
      if (appointment.patient.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Access denied." });
      }
      if (appointment.status !== "pending") {
        return res.status(400).json({ message: "Only pending appointments can be deleted." });
      }
    }

    await appointment.deleteOne();
    res.status(200).json({ message: "Appointment deleted successfully" });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid appointment ID format." });
    }
    res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
};

module.exports = { getAppointments, getAppointmentById, createAppointment, updateAppointment, patchAppointment, deleteAppointment };
