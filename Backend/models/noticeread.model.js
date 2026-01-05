// models/noticeRead.model.js
const mongoose = require("mongoose");

const noticeReadSchema = new mongoose.Schema(
  {
    noticeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Notice",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    role: {
      type: String,
      enum: ["STUDENT", "LECTURER", "MAIN_ADMIN", "SUB_ADMIN"],
      required: true,
    },
    readAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

noticeReadSchema.index({ noticeId: 1, userId: 1 }, { unique: true });

module.exports = mongoose.model("NoticeRead", noticeReadSchema);
