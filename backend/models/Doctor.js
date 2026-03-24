const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  name: String,
  specialization: String,
  experience: Number,
  location: String,
  availableSlots: [String]
});

module.exports = mongoose.model("Doctor", doctorSchema);