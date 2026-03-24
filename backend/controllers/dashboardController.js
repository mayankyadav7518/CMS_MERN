const Slot = require("../models/Slot");
const Appointment = require("../models/Appointment");

const doctorDashboard = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const { date } = req.query;

    let start, end;

    if (date) {
      start = new Date(date);
      start.setHours(0, 0, 0, 0);

      end = new Date(date);
      end.setHours(23, 59, 59, 999);
    }

    // ✅ SLOT FILTER
    const slotFilter = {
      doctorId,
      ...(date && {
        date: { $gte: start, $lte: end },
      }),
    };

    // ✅ APPOINTMENT FILTER (FIXED FIELD)
    const appointmentFilter = {
      doctorId,
      ...(date && {
        appointmentDate: { $gte: start, $lte: end },
      }),
    };

    const totalSlots = await Slot.countDocuments(slotFilter);

    const availableSlots = await Slot.countDocuments({
      ...slotFilter,
      isBooked: false,
    });

    // 🔥 CORRECT COUNT
    const bookedAppointments = await Appointment.countDocuments(
      appointmentFilter
    );

    res.json({
      totalSlots,
      availableSlots,
      bookedAppointments,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error fetching dashboard",
    });
  }
};

module.exports = { doctorDashboard };