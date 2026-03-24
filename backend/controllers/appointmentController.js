const Appointment = require("../models/Appointment");
const Slot = require("../models/Slot");

// BOOK APPOINTMENT
const DoctorProfile = require("../models/DoctorProfile");

exports.bookAppointment = async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;

    let { slotId, patientName, mobile, age, problem } = req.body;

    const slot = await Slot.findById(slotId);

    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }

    if (slot.isBooked) {
      return res.status(400).json({ message: "Already booked" });
    }

    // ✅ FETCH FEES
    const doctorProfile = await DoctorProfile.findOne({
      doctorId: slot.doctorId,
    });

    const fees = doctorProfile?.fees || 0;

    // ✅ DETERMINE BOOKING TYPE
    let patientId = null;
    let bookedBy = "";

    if (userRole === "patient") {
      patientId = userId;
      bookedBy = "patient";
      mobile = req.user.mobile;
    } else if (userRole === "doctor") {
      patientId = req.body.patientId || null; 
      bookedBy = "doctor";
    }

    const appointment = new Appointment({
      doctorId: slot.doctorId,
      patientId,
      slotId,

      patientName,
      mobile,
      age,
      problem,

      appointmentDate: slot.date,
      timeSlot: `${slot.startTime} - ${slot.endTime}`,

      consultationFees: fees,

      bookedBy,
    });

    await appointment.save();

    slot.isBooked = true;
    await slot.save();

    res.json({
      message: "Appointment booked successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDoctorAppointments = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const { date } = req.query;

    let query = { doctorId };

    // ✅ FIX: use appointmentDate
    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);

      const end = new Date(date);
      end.setHours(23, 59, 59, 999);

      query.appointmentDate = {
        $gte: start,
        $lte: end,
      };
    }

    const appointments = await Appointment.find(query)
      .populate("slotId")
      .sort({ appointmentDate: -1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getPatientAppointments = async (req, res) => {
  try {
    const patientId = req.user.id;
    const { date } = req.query;

    let query = {
      $or: [
        { patientId: req.user.id }, // logged-in patient
        { mobile: req.user.mobile }, // fallback
      ],
    };

    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);

      const end = new Date(date);
      end.setHours(23, 59, 59, 999);

      query.appointmentDate = {
        $gte: start,
        $lte: end,
      };
    }

    const appointments = await Appointment.find(query)
      .populate("doctorId", "name email")
      .populate("slotId")
      .sort({ appointmentDate: -1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
