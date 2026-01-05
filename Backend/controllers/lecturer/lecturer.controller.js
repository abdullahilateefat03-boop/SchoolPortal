const User = require("../../models/users.model");
const Course = require("../../models/courses.model");
// const Result = require("../../models/results.model");

/* =====================================================
   GET LECTURER PROFILE
===================================================== */

exports.getDashboard = async (req, res) => {
  try {
     const user = await User.findById(req.user.id)
      .select("-password")
      .populate("lecturerDetails.faculty", "name")
      .populate("lecturerDetails.department", "name");


    if (!user || user.role !== "LECTURER") {
      return res.status(404).json({ message: "Lecturer not found" });
    }

    const l = user.lecturerDetails || {};

    const fullName = `${l.professionalTitle || ""} ${l.honorific || ""} ${l.surname || ""} ${l.firstName || ""} ${l.middleName || ""}`
      .replace(/\s+/g, " ")
      .trim();

    res.json({
      fullName,
      email: user.email,
      phone: l.phone || "",
      honorific: l.honorific || "",
      professionalTitle: l.professionalTitle || "",
      staffId: l.staffId || null,
      yearsOfExperience: l.yearsOfExperience || 0,
      passport: l.passport || null,
        // ✅ NEW
      faculty: l.faculty?.name || null,
      department: l.department?.name || null,
      isApproved: user.isApproved,
    });
     // ✅ THIS IS THE FIX
      
   
  } catch (err) {
    console.error("LECTURER DASHBOARD ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* =====================================================
   GENERATE STAFF ID
===================================================== */
exports.generateLecturerId = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate("lecturerDetails.department", "name");

    if (!user || user.role !== "LECTURER") {
      return res.status(404).json({ message: "Lecturer not found" });
    }

    const lecturerDetails = user.lecturerDetails || {};

    if (lecturerDetails.portfolioStatus !== "Accepted" || !user.isApproved) {
      return res.status(400).json({
        message: "Cannot generate Staff ID. Lecturer not approved."
      });
    }

    if (user.idGenerated) {
      return res.status(400).json({ message: "Staff ID already generated" });
    }

    if (!user.lecturerDetails.department || !user.lecturerDetails.department.name) {
  return res.status(400).json({
    message: "Lecturer must be assigned a department first"
  });
}

    const deptName = lecturerDetails.department.name;
    const deptAbbr = deptName
      .split(" ")
      .map(w => w[0])
      .join("")
      .toUpperCase();

    const year = new Date().getFullYear().toString().slice(-2);

    let staffId;
    let exists;

    do {
      const rand = Math.floor(100 + Math.random() * 900);
      staffId = `L/${year}${deptAbbr}/${rand}`;
      exists = await User.findOne({ "lecturerDetails.staffId": staffId });
    } while (exists);

    lecturerDetails.staffId = staffId;
    user.idGenerated = true;

    await user.save();

    res.json({ message: "Staff ID generated", staffId });
  } catch (err) {
    console.error("STAFF ID ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};






/* =====================================================
// Additional features like getMyCourses, getStudentsForMyCourse,
// getCourseStats, getTotalStudents, getPerformanceStats
// are commented out and can be enabled when needed
===================================================== */
