const mongoose = require("mongoose");

const doctorProfileSchema = new mongoose.Schema({

  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true
  },

  doctorName: String,
  qualification: String,
  age: Number,
  gender: String,
  about: String,
  clinicName: String,
  clinicAddress: String,
  fees: Number,
  profileImage: String

});

module.exports = mongoose.model("DoctorProfile", doctorProfileSchema);