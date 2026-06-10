const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const {
  getAppointments, getAppointmentById, createAppointment, updateAppointment, patchAppointment, deleteAppointment,
} = require("../controllers/appointmentController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const appointmentValidation = [
  body("doctor").notEmpty().withMessage("Doctor is required"),
  body("date").notEmpty().withMessage("Date is required"),
  body("time").notEmpty().withMessage("Time is required"),
  body("reason").trim().notEmpty().withMessage("Reason for appointment is required"),
];

router.get("/", protect, getAppointments);
router.get("/:id", protect, getAppointmentById);
router.post("/", protect, appointmentValidation, createAppointment);
router.put("/:id", protect, adminOnly, updateAppointment);
router.patch("/:id", protect, patchAppointment);
router.delete("/:id", protect, deleteAppointment);

module.exports = router;
