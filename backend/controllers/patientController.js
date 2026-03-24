const User = require("../models/User");

exports.getPatientProfile = async (req, res) => {
  try {
    const { id, role, mobile } = req.user;

    // ✅ Only allow patient
    if (role !== "patient") {
      return res.status(403).json({
        message: "Access denied. Only patients allowed",
      });
    }

    // ✅ Fetch user from DB
    const patient = await User.findById(id).select(
      "_id name email mobile role"
    );

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    res.json({
      success: true,
      data: patient,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};