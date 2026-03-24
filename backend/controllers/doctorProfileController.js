const DoctorProfile = require("../models/DoctorProfile");


// CREATE OR UPDATE PROFILE

exports.saveProfile = async (req, res) => {

  try {

    const doctorId = req.user.id;

    const {
      doctorName,
      qualification,
      age,
      gender,
      about,
      clinicName,
      clinicAddress,
      fees
    } = req.body;

    let profileImage = "";

    if (req.file) {
      profileImage = req.file.filename;
    }

    const existingProfile = await DoctorProfile.findOne({ doctorId });

    if (existingProfile) {

      existingProfile.doctorName = doctorName;
      existingProfile.qualification = qualification;
      existingProfile.age = age;
      existingProfile.gender = gender;
      existingProfile.about = about;
      existingProfile.clinicName = clinicName;
      existingProfile.clinicAddress = clinicAddress;
      existingProfile.fees = fees;

      if (profileImage) {
        existingProfile.profileImage = profileImage;
      }

      await existingProfile.save();

      return res.json({ message: "Profile Updated", existingProfile });
    }

    const profile = new DoctorProfile({
      doctorId,
      doctorName,
      qualification,
      age,
      gender,
      about,
      clinicName,
      clinicAddress,
      fees,
      profileImage
    });

    await profile.save();

    res.json({ message: "Profile Created", profile });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// GET PROFILE

exports.getProfile = async (req, res) => {

  try {

    const doctorId = req.user.id;

    const profile = await DoctorProfile.findOne({ doctorId });

    res.json(profile);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};