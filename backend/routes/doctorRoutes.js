const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const {
  getDoctors, getDoctorById, createDoctor, updateDoctor, patchDoctor, deleteDoctor,
} = require("../controllers/doctorController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const doctorValidation = [
  body("name").trim().notEmpty().withMessage("Doctor name is required"),
  body("specialization").trim().notEmpty().withMessage("Specialization is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("phone").notEmpty().withMessage("Phone number is required"),
  body("experience").isNumeric().withMessage("Experience must be a number"),
  body("fee").isNumeric().withMessage("Fee must be a number"),
];

router.get("/", getDoctors);
router.get("/:id", getDoctorById);
router.post("/", protect, adminOnly, doctorValidation, createDoctor);
router.put("/:id", protect, adminOnly, updateDoctor);
router.patch("/:id", protect, adminOnly, patchDoctor);
router.delete("/:id", protect, adminOnly, deleteDoctor);

module.exports = router;
