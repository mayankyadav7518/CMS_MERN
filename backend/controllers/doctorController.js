const Slot = require("../models/Slot");
const User = require("../models/User");
const DoctorProfile = require("../models/DoctorProfile");


const getAllDoctors = async (req, res) => {

  try {

    const doctors = await User.aggregate([
      {
        $match: { role: "doctor" }
      },
      {
        $lookup: {
          from: "doctorprofiles",
          localField: "_id",
          foreignField: "doctorId",
          as: "profile"
        }
      },
      {
        $unwind: {
          path: "$profile",
          preserveNullAndEmptyArrays: true
        }
      },
      {
        $project: {
          doctorId: "$_id",
          name: 1,
          email: 1,
          mobile: 1,
          qualification: "$profile.qualification",
          clinicName: "$profile.clinicName",
          clinicAddress: "$profile.clinicAddress",
          fees: "$profile.fees",
          profileImage: "$profile.profileImage"
        }
      }
    ]);

    res.json(doctors);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const createSlots = async (req, res) => {
  try {
    const { startDate, endDate, startTime, endTime, interval } = req.body;
    const doctorId = req.user.id;

    let slots = [];

    let start = new Date(startDate);
    let end = new Date(endDate);

    // ✅ Normalize start & end dates
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);

    // ✅ Duplicate check (for startDate)
    const startDay = new Date(startDate);
    startDay.setHours(0, 0, 0, 0);

    const endDay = new Date(startDate);
    endDay.setHours(23, 59, 59, 999);

    const existing = await Slot.findOne({
      doctorId,
      date: {
        $gte: startDay,
        $lte: endDay,
      },
    });

    if (existing) {
      return res.status(400).json({
        message: "Slots already created for this date",
      });
    }

    while (start <= end) {
      let currentTime = new Date(`1970-01-01T${startTime}`);
      let finishTime = new Date(`1970-01-01T${endTime}`);

      while (currentTime < finishTime) {
        let slotEnd = new Date(currentTime.getTime() + interval * 60000);

        if (slotEnd > finishTime) break;

        // ✅ Important: clone & normalize date
        const slotDate = new Date(start);
        slotDate.setHours(0, 0, 0, 0);

        slots.push({
          doctorId,
          date: slotDate,
          startTime: currentTime.toTimeString().slice(0, 5),
          endTime: slotEnd.toTimeString().slice(0, 5),
        });

        currentTime = slotEnd;
      }

      start.setDate(start.getDate() + 1);
    }

    await Slot.insertMany(slots);

    res.json({
      message: `${slots.length} slots created successfully`,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDoctorSlots = async (req, res) => {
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

    const slots = await Slot.find(query).sort({ date: 1, startTime: 1 });

    res.json(slots);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllDoctors, createSlots, getDoctorSlots };