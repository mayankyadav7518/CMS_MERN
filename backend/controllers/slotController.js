const Slot = require("../models/Slot");

exports.createSlot = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const { date, startTime, endTime } = req.body;

    // ✅ Normalize date (remove time part)
    const slotDate = new Date(date);
    slotDate.setHours(0, 0, 0, 0);

    const slot = new Slot({
      doctorId,
      date: slotDate,
      startTime,
      endTime,
    });

    await slot.save();

    res.json({ message: "Slot created" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDoctorSlots = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const { date } = req.query;

    let query = { doctorId };

    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);

      const end = new Date(date);
      end.setHours(23, 59, 59, 999);

      query.date = {
        $gte: start,
        $lte: end,
      };
    }

    const slots = await Slot.find(query).sort({ startTime: 1 });

    res.json(slots);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAvailableSlots = async (req, res) => {
  try {
    const { doctorId, date } = req.query;

    let query = {
      doctorId,
      isBooked: false,
    };

    if (date) {
      const start = new Date(date);
      start.setHours(0,0,0,0);

      const end = new Date(date);
      end.setHours(23,59,59,999);

      query.date = { $gte: start, $lte: end };
    }

    const slots = await Slot.find(query).sort({ startTime: 1 });

    res.json(slots);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};