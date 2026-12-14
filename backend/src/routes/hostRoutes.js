const express = require("express");

const protect = require("../middleware/authMiddleware");

const {
  removeParticipant,
  endMeeting,
} = require("../controllers/hostController");

const router = express.Router();

router.post("/:meetingCode/remove-participant", protect, removeParticipant);

router.post("/:meetingCode/end", protect, endMeeting);

module.exports = router;
