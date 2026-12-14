const { RoomServiceClient } = require("livekit-server-sdk");
const Meeting = require("../models/Meeting");

const getRoomService = () => {
  const livekitUrl = process.env.LIVEKIT_URL;

  if (!livekitUrl) {
    throw new Error("LiveKit URL is not configured.");
  }

  // LiveKit RoomServiceClient requires an HTTPS host.
  const host = livekitUrl.replace(/^wss:/, "https:");

  return new RoomServiceClient(
    host,
    process.env.LIVEKIT_API_KEY,
    process.env.LIVEKIT_API_SECRET,
  );
};

// Verify that the logged-in user created this meeting.
const verifyHost = async (meetingCode, userId) => {
  const meeting = await Meeting.findOne({
    meetingCode: meetingCode.toUpperCase(),
  });

  if (!meeting) {
    return { error: "Meeting not found.", status: 404 };
  }

  if (meeting.host.toString() !== userId.toString()) {
    return {
      error: "Only the meeting host can perform this action.",
      status: 403,
    };
  }

  if (meeting.status === "ended") {
    return { error: "This meeting has already ended.", status: 400 };
  }

  return { meeting };
};

// Remove a participant.
const removeParticipant = async (req, res) => {
  try {
    const { meetingCode } = req.params;
    const { participantIdentity } = req.body;

    if (!participantIdentity) {
      return res.status(400).json({
        success: false,
        message: "Participant identity is required.",
      });
    }

    const result = await verifyHost(meetingCode, req.user._id);

    if (result.error) {
      return res.status(result.status).json({
        success: false,
        message: result.error,
      });
    }

    if (participantIdentity === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "Host cannot remove themselves using this action.",
      });
    }

    const roomService = getRoomService();

    await roomService.removeParticipant(
      result.meeting.roomName,
      participantIdentity,
    );

    return res.status(200).json({
      success: true,
      message: "Participant removed successfully.",
    });
  } catch (error) {
    console.error("Remove participant error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to remove participant.",
    });
  }
};

// End the entire meeting.
const endMeeting = async (req, res) => {
  try {
    const result = await verifyHost(req.params.meetingCode, req.user._id);

    if (result.error) {
      return res.status(result.status).json({
        success: false,
        message: result.error,
      });
    }

    const roomService = getRoomService();

    await roomService.deleteRoom(result.meeting.roomName);

    result.meeting.status = "ended";
    await result.meeting.save();

    return res.status(200).json({
      success: true,
      message: "Meeting ended successfully.",
    });
  } catch (error) {
    console.error("End meeting error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to end meeting.",
    });
  }
};

module.exports = {
  removeParticipant,
  endMeeting,
};
