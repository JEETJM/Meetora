const express = require("express");
const protect = require("../middleware/authMiddleware");

const {
  generateMeetingToken,
  removeMeetingParticipant,
  endMeeting,
  createJoinRequest,
  getPendingRequests,
  respondToJoinRequest,
  checkJoinRequestStatus,
} = require("../controllers/livekitController");

const router = express.Router();

// LiveKit token
router.post("/:meetingCode/token", protect, generateMeetingToken);

// Waiting Room
router.post("/:meetingCode/request", protect, createJoinRequest);

router.get("/:meetingCode/requests", protect, getPendingRequests);

router.patch(
  "/:meetingCode/requests/:requestId",
  protect,
  respondToJoinRequest,
);

router.get("/:meetingCode/request-status", protect, checkJoinRequestStatus);

// Host controls
router.delete(
  "/:meetingCode/participants/:identity",
  protect,
  removeMeetingParticipant,
);

router.post("/:meetingCode/end", protect, endMeeting);

module.exports = router;
