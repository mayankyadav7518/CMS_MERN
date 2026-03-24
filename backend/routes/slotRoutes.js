const express = require("express");
const router = express.Router();

const { getAvailableSlots } = require("../controllers/slotController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/available", authMiddleware, getAvailableSlots);

module.exports = router;