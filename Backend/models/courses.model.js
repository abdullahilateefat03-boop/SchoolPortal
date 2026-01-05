const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    courseCode: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
      index: true
    },

    courseTitle: {
      type: String,
      required: true,
      trim: true
    },

    unit: {
      type: Number,
      required: true,
      min: 1
    },

    level: {
      type: Number,
      required: true,
      min: 100,
      max: 600
    },

    semester: {
      type: String,
      enum: ["First", "Second"],
      required: true
    },

    // 🔥 NEW FIELD
    status: {
      type: String,
      enum: ["C", "R", "E"], // C=Compulsory, R=Required, E=Elective
      default: "C",
      required: true
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
      index: true
    },

    faculty: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Faculty",
      required: true,
      index: true
    },

    session: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Session",
      required: true,
      index: true
    },

    lecturer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    registrationActive: {
      type: Boolean,
      default: false
    },

    registrationDeadline: {
      type: Date,
      default: null
    },

  
  },
  { timestamps: true }
);

/* 🔐 Prevent duplicate course codes per department & session */
courseSchema.index(
  { courseCode: 1, department: 1, session: 1 },
  { unique: true }
);

module.exports = mongoose.model("Course", courseSchema);
