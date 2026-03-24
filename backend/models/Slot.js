const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema({

  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  date: Date,

  startTime: String,

  endTime: String,

  isBooked: {
    type: Boolean,
    default: false
  }

});

module.exports = mongoose.model("Slot", slotSchema);