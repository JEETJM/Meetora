
const crypto = require("crypto");
const Meeting = require("../models/Meeting");

// Create a new meeting
const createMeeting = async (req, res) => {
  try {
    const title =
      req.body.title?.trim() || "Instant Meeting";

    const roomName = `meetora-${crypto.randomUUID()}`;

    const meetingCode = crypto
      .randomBytes(4)
      .toString("hex")
      .toUpperCase();

    const meeting = await Meeting.create({
      title,
      roomName,
      meetingCode,
      host: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Meeting created successfully.",
      meeting: {
        id: meeting._id,
        title: meeting.title,
        roomName: meeting.roomName,
        meetingCode: meeting.meetingCode,
        status: meeting.status,
        createdAt: meeting.createdAt,
      },
    });
  } catch (error) {
    console.error("Create meeting error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to create meeting.",
    });
  }
};

// Get meetings created by logged-in user
const getMyMeetings = async (req, res) => {
  try {
    const meetings = await Meeting.find({
      host: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: meetings.length,
      meetings,
    });
  } catch (error) {
    console.error("Get meetings error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch meetings.",
    });
  }
};

module.exports = {
  createMeeting,
  getMyMeetings,
};
