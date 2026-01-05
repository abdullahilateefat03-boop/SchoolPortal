const User = require("../../models/users.model");

// ------------------- GET DASHBOARD -------------------
exports.getDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select("-password")
      .populate("studentDetails.faculty", "name")
      .populate("studentDetails.department", "name");

    if (!user || user.role !== "STUDENT") {
      return res.status(404).json({ message: "Student not found" });
    }

    const s = user.studentDetails;

    res.json({
      fullName: `${s.firstName} ${s.middleName || ""} ${s.surname}`.trim(),
      email: user.email,
      phone: s.phone,

      modeOfStudy: s.modeOfStudy,
      modeOfEntry: s.modeOfEntry,
      admissionStatus: s.admissionStatus,
      matricNo: s.matricNo,

      // ✅ AUTO-ALIGNED ACADEMIC STRUCTURE
      faculty: s.faculty ? s.faculty.name : null,
      department: s.department ? s.department.name : null,

      // ✅ Programme === Department
      programme: s.department ? s.department.name : null,

      hasPaid: s.hasPaid,
      paymentStatus: s.paymentStatus,
    });
  } catch (err) {
    console.error("STUDENT DASHBOARD ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ------------------- GENERATE MATRIC NO -------------------
exports.generateMatric = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user || user.role !== "STUDENT")
      return res.status(404).json({ message: "Student not found" });

    if (user.idGenerated || user.studentDetails.matricNo)
      return res.status(400).json({ message: "Matric number already generated" });

    // Extract faculty and department abbreviations
    const facultyAbbr = (user.studentDetails.faculty || "GEN").split(" ").map(w => w[0]).join("").toUpperCase(); // e.g., "Computing and IT" => "CIT"
    const deptAbbr = (user.studentDetails.department || "GEN").split(" ").map(w => w[0]).join("").toUpperCase(); // e.g., "Computer Science" => "CS"

    const random = Math.floor(1000 + Math.random() * 9000);
    const matricNo = `${facultyAbbr}/${deptAbbr}/${new Date().getFullYear()}/${random}`;

    user.studentDetails.matricNo = matricNo;
    user.idGenerated = true;

    await user.save();

    res.json({ message: "Matric number generated", matricNo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};



