const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., "2025/2026"
  startDate: Date,
  endDate: Date,
  isActive: { type: Boolean, default: false },
});

module.exports = mongoose.model("Session", sessionSchema);
