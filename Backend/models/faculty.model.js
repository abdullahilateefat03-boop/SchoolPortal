const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, // e.g., "Faculty of Pure and Applied Science"
  departments: [{ type: mongoose.Schema.Types.ObjectId, ref: "Department" }],
});

module.exports = mongoose.model("Faculty", facultySchema);
