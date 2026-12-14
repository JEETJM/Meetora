const mongoose = require("mongoose");

const meetingRequestSchema = new mongoose.Schema(
  {
    meeting: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Meeting",
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    requestedAt: {
      type: Date,
      default: Date.now,
    },

    respondedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// Prevent duplicate join requests
meetingRequestSchema.index({ meeting: 1, user: 1 }, { unique: true });

const MeetingRequest =
  mongoose.models.MeetingRequest ||
  mongoose.model("MeetingRequest", meetingRequestSchema);

module.exports = MeetingRequest;