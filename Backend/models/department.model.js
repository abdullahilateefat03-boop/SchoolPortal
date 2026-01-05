const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, // e.g., "Public Health Science"
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: "Faculty", required: true },
  maxLevel: { type: Number, default: 400 }, // e.g., 400 for most, 500/600 for special programs
});

module.exports = mongoose.model("Department", departmentSchema);
