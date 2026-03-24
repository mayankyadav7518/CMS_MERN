const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  slotId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Slot",
  },

  patientName: String,
  mobile: String,
  age: Number,
  problem: String,

  appointmentDate: Date,
  timeSlot: String,
  consultationFees: Number,

  bookedBy: {
    type: String,
    enum: ["doctor", "patient"],
    default: "patient",
  },
}, { timestamps: true });

module.exports = mongoose.model("Appointment", appointmentSchema);