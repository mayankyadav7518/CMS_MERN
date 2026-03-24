const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { getPatientProfile } = require("../controllers/patientController");

router.get("/profile", authMiddleware, getPatientProfile);

module.exports = router;