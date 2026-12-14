
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const meetingRoutes = require("./routes/meetingRoutes");
const livekitRoutes = require("./routes/livekitRoutes");
const hostRoutes = require("./routes/hostRoutes");
const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/host", hostRoutes);
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Meetora backend is running!",
    project: "Meetora",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/meetings", meetingRoutes);
app.use("/api/livekit", livekitRoutes);

module.exports = app;
