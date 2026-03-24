const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { doctorDashboard } = require("../controllers/dashboardController");

router.get("/doctor-dashboard", authMiddleware, doctorDashboard);

module.exports = router;