const express = require("express");

const protect = require("../middleware/authMiddleware");

const { generateMeetingToken } = require("../controllers/livekitController");

const router = express.Router();

// Generate token for an authenticated meeting participant
router.post("/:meetingCode/token", protect, generateMeetingToken);

module.exports = router;
