const User = require("../models/users.model");

const isApprovedStudent = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user || user.role !== "STUDENT") {
      return res.status(403).json({ message: "Access denied. Not a student." });
    }

    // Check if student has been approved by admin
    if (!user.studentDetails.approved || user.studentDetails.admissionStatus !== "Accepted") {
      return res.status(403).json({ message: "Student not approved yet" });
    }

    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = isApprovedStudent;
