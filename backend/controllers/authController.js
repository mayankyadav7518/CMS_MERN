const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// REGISTER
exports.register = async (req, res) => {

  try {

    const { name, email, mobile, password, role } = req.body;

    // validate role
    if (!["doctor", "patient"].includes(role)) {
      return res.status(400).json({
        message: "Invalid role selected"
      });
    }

    // check existing user
    const existingUser = await User.findOne({
      $or: [{ email }, { mobile }]
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      name,
      email,
      mobile,
      password: hashedPassword,
      role
    });

    await user.save();

    res.status(201).json({
      message: "User registered successfully",
      userId: user._id
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};



// LOGIN
exports.login = async (req, res) => {

  try {

    const { identifier, password } = req.body;

    // login via email OR mobile
    const user = await User.findOne({
      $or: [
        { email: identifier },
        { mobile: identifier }
      ]
    });

    if (!user) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid password"
      });
    }

    // generate token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        mobile: user.mobile
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
        mobile: user.mobile,
      }
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};