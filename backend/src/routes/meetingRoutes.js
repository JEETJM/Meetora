
const express = require("express");

const {
  createMeeting,
  getMyMeetings,
} = require("../controllers/meetingController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Both routes require login
router.post("/", protect, createMeeting);
router.get("/my", protect, getMyMeetings);

module.exports = router;
