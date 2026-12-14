
const mongoose = require("mongoose");

const meetingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    roomName: {
      type: String,
      required: true,
      unique: true,
    },

    meetingCode: {
      type: String,
      required: true,
      unique: true,
    },

    host: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["created", "live", "ended"],
      default: "created",
    },
  },
  { timestamps: true }
);

const Meeting =
  mongoose.models.Meeting ||
  mongoose.model("Meeting", meetingSchema);

module.exports = Meeting;
