const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const {
  saveProfile,
  getProfile
} = require("../controllers/doctorProfileController");


router.post(
  "/save-profile",
  authMiddleware,
  upload.single("profileImage"),
  saveProfile
);

router.get(
  "/get-profile",
  authMiddleware,
  getProfile
);

module.exports = router;