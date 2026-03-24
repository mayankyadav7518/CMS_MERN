const express = require("express");
const { getAllDoctors, createSlots, getDoctorSlots } = require("../controllers/doctorController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Create appointment slots
router.get("/all-doctors", getAllDoctors);
router.post("/create-slots", authMiddleware, createSlots);
router.get("/slots", authMiddleware, getDoctorSlots);


module.exports = router;