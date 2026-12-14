const { AccessToken } = require("livekit-server-sdk");
const Meeting = require("../models/Meeting");
const MeetingRequest = require("../models/MeetingRequest");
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
    if (meeting.status === "ended") {
      return res.status(400).json({
        success: false,
        message: "This meeting has already ended.",
      });
    }

    // ==========================================
    // WAITING ROOM APPROVAL CHECK
    // ==========================================

    const isHost = meeting.host.toString() === req.user._id.toString();

    // Host can join directly.
    // Other participants need host approval.
    if (!isHost) {
      const joinRequest = await MeetingRequest.findOne({
        meeting: meeting._id,
        user: req.user._id,
      });

      if (!joinRequest) {
        return res.status(403).json({
          status: "not_requested",
          message: "Please request permission to join this meeting.",
        });
      }

      if (joinRequest.status === "pending") {
        return res.status(403).json({
          status: "pending",
          message: "Your join request is waiting for host approval.",
        });
      }

      if (joinRequest.status === "rejected") {
        return res.status(403).json({
          status: "rejected",
          message: "Your join request was rejected by the host.",
        });
      }

      if (joinRequest.status !== "approved") {
        return res.status(403).json({
          status: "not_approved",
          message: "You are not allowed to join this meeting.",
        });
      }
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
        hostId: meeting.host.toString(),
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

const { RoomServiceClient } = require("livekit-server-sdk");

// Create LiveKit Room Service client
const getRoomService = () => {
  const serverUrl = process.env.LIVEKIT_URL.replace(/^wss:/, "https:");

  return new RoomServiceClient(
    serverUrl,
    process.env.LIVEKIT_API_KEY,
    process.env.LIVEKIT_API_SECRET,
  );
};

// Check whether the current user created this meeting
const getHostMeeting = async (meetingCode, userId) => {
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

  return { meeting };
};

// Remove a participant
const removeMeetingParticipant = async (req, res) => {
  try {
    const { meetingCode, identity } = req.params;

    if (!identity) {
      return res.status(400).json({
        success: false,
        message: "Participant identity is required.",
      });
    }

    const result = await getHostMeeting(meetingCode, req.user._id);

    if (result.error) {
      return res.status(result.status).json({
        success: false,
        message: result.error,
      });
    }

    const { meeting } = result;

    if (meeting.status === "ended") {
      return res.status(400).json({
        success: false,
        message: "This meeting has already ended.",
      });
    }

    // Update meeting status when a participant joins
    if (meeting.status === "created") {
      meeting.status = "live";
      await meeting.save();
    }

    if (identity === meeting.host.toString()) {
      return res.status(400).json({
        success: false,
        message: "The host cannot remove themselves.",
      });
    }

    const roomService = getRoomService();

    await roomService.removeParticipant(meeting.roomName, identity);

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

// End the entire meeting
const endMeeting = async (req, res) => {
  try {
    const { meetingCode } = req.params;

    const result = await getHostMeeting(meetingCode, req.user._id);

    if (result.error) {
      return res.status(result.status).json({
        success: false,
        message: result.error,
      });
    }

    const { meeting } = result;

    if (meeting.status === "ended") {
      return res.status(400).json({
        success: false,
        message: "Meeting has already ended.",
      });
    }

    const roomService = getRoomService();

    await roomService.deleteRoom(meeting.roomName);

    meeting.status = "ended";
    await meeting.save();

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

// ======================================
// WAITING ROOM: CREATE JOIN REQUEST
// ======================================

const createJoinRequest = async (req, res) => {
  try {
    const meetingCode = req.params.meetingCode?.trim().toUpperCase();

    const meeting = await Meeting.findOne({ meetingCode });

    if (!meeting) {
      return res.status(404).json({
        success: false,
        message: "Meeting not found.",
      });
    }

    if (meeting.status === "ended") {
      return res.status(400).json({
        success: false,
        message: "This meeting has already ended.",
      });
    }

    // Host does not need approval
    if (meeting.host.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "Host does not need a join request.",
      });
    }

    let request = await MeetingRequest.findOne({
      meeting: meeting._id,
      user: req.user._id,
    });

    if (request) {
      if (request.status === "approved") {
        return res.status(200).json({
          success: true,
          status: "approved",
          message: "Your request is already approved.",
        });
      }

      if (request.status === "pending") {
        return res.status(200).json({
          success: true,
          status: "pending",
          message: "Your request is already waiting for approval.",
        });
      }

      // Allow a rejected user to request again
      request.status = "pending";
      request.requestedAt = new Date();
      request.respondedAt = null;

      await request.save();
    } else {
      request = await MeetingRequest.create({
        meeting: meeting._id,
        user: req.user._id,
        status: "pending",
      });
    }

    return res.status(201).json({
      success: true,
      status: request.status,
      message: "Join request sent. Waiting for host approval.",
    });
  } catch (error) {
    console.error("Create join request error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to send join request.",
    });
  }
};

// ======================================
// HOST: GET PENDING REQUESTS
// ======================================

const getPendingRequests = async (req, res) => {
  try {
    const result = await getHostMeeting(req.params.meetingCode, req.user._id);

    if (result.error) {
      return res.status(result.status).json({
        success: false,
        message: result.error,
      });
    }

    const requests = await MeetingRequest.find({
      meeting: result.meeting._id,
      status: "pending",
    })
      .populate("user", "name email")
      .sort({ requestedAt: 1 });

    return res.status(200).json({
      success: true,
      count: requests.length,
      requests,
    });
  } catch (error) {
    console.error("Get pending requests error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch join requests.",
    });
  }
};

// ======================================
// HOST: ADMIT OR REJECT PARTICIPANT
// ======================================

const respondToJoinRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { action } = req.body;

    if (!["approved", "rejected"].includes(action)) {
      return res.status(400).json({
        success: false,
        message: "Action must be approved or rejected.",
      });
    }

    const result = await getHostMeeting(req.params.meetingCode, req.user._id);

    if (result.error) {
      return res.status(result.status).json({
        success: false,
        message: result.error,
      });
    }

    if (result.meeting.status === "ended") {
      return res.status(400).json({
        success: false,
        message: "This meeting has already ended.",
      });
    }

    const request = await MeetingRequest.findOne({
      _id: requestId,
      meeting: result.meeting._id,
      status: "pending",
    });

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Pending request not found.",
      });
    }

    request.status = action;
    request.respondedAt = new Date();

    await request.save();

    return res.status(200).json({
      success: true,
      status: request.status,
      message:
        action === "approved" ?
          "Participant approved successfully."
        : "Participant request rejected.",
    });
  } catch (error) {
    console.error("Respond to request error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to process join request.",
    });
  }
};

// ======================================
// PARTICIPANT: CHECK REQUEST STATUS
// ======================================

const checkJoinRequestStatus = async (req, res) => {
  try {
    const meeting = await Meeting.findOne({
      meetingCode: req.params.meetingCode?.trim().toUpperCase(),
    });

    if (!meeting) {
      return res.status(404).json({
        success: false,
        message: "Meeting not found.",
      });
    }

    const request = await MeetingRequest.findOne({
      meeting: meeting._id,
      user: req.user._id,
    });

    return res.status(200).json({
      success: true,
      status: request?.status || "not_requested",
      meetingStatus: meeting.status,
    });
  } catch (error) {
    console.error("Check request status error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to check request status.",
    });
  }
};

module.exports = {
  generateMeetingToken,
  removeMeetingParticipant,
  endMeeting,

  createJoinRequest,
  getPendingRequests,
  respondToJoinRequest,
  checkJoinRequestStatus,
};
