const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const slotRoutes = require("./routes/slotRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const doctorProfileRoutes = require("./routes/doctorProfileRoutes");


const app = express();

// connect database
connectDB();

app.use(cors());
app.use(express.json());

// auth routes
app.use("/api/auth", authRoutes);

// doctor routes
app.use("/api/doctor", doctorRoutes);
app.use("/api/doctor", doctorProfileRoutes);

// patient routes
app.use("/api/patient", require("./routes/patientRoutes"));

// appointment routes
app.use("/api/appointment", appointmentRoutes);

// slots routes
app.use("/api/slots", slotRoutes);

// dashboard routes
app.use("/api/dashboard", dashboardRoutes);

app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
  res.send("API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});