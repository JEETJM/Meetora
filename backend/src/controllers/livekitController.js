const { AccessToken } = require("livekit-server-sdk");
const Meeting = require("../models/Meeting");

const generateMeetingToken = async (req, res) => {
  try {
    const meetingCode = req.params.meetingCode?.trim().toUpperCase();

    if (!meetingCode) {
      return res.status(400).json({
        success: false,
        message: "Meeting code is required.",
      });
    }

    // Find meeting using its invitation code
    const meeting = await Meeting.findOne({
      meetingCode,
    });

    if (!meeting) {
      return res.status(404).json({
        success: false,
        message: "Meeting not found. Check the meeting code.",
      });
    }

    if (
      !process.env.LIVEKIT_URL ||
      !process.env.LIVEKIT_API_KEY ||
      !process.env.LIVEKIT_API_SECRET
    ) {
      return res.status(500).json({
        success: false,
        message: "LiveKit credentials are not configured.",
      });
    }

    // Create a secure LiveKit access token
    const accessToken = new AccessToken(
      process.env.LIVEKIT_API_KEY,
      process.env.LIVEKIT_API_SECRET,
      {
        identity: req.user._id.toString(),
        name: req.user.name,
        ttl: "1h",
      },
    );

    accessToken.addGrant({
      roomJoin: true,
      room: meeting.roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    });

    const token = await accessToken.toJwt();

    return res.status(200).json({
      success: true,
      message: "Meeting access token generated.",
      serverUrl: process.env.LIVEKIT_URL,
      token,
      meeting: {
        id: meeting._id,
        title: meeting.title,
        meetingCode: meeting.meetingCode,
        roomName: meeting.roomName,
      },
    });
  } catch (error) {
    console.error("LiveKit token error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to generate meeting access token.",
    });
  }
};

module.exports = {
  generateMeetingToken,
};
