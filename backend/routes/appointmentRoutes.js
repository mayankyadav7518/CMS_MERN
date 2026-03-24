const express = require("express");
const router = express.Router();

const {
  bookAppointment,
  getDoctorAppointments,
  getPatientAppointments
} = require("../controllers/appointmentController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/book", authMiddleware, bookAppointment);

router.get("/doctor-appointments", authMiddleware, getDoctorAppointments);

router.get("/patient-appointments", authMiddleware, getPatientAppointments);


module.exports = router;