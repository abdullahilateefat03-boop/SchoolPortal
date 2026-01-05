const User = require("../../models/users.model"); // unified login info
const sendEmail = require("../../utils/email");
const bcrypt = require("bcryptjs");
const Payment = require("../../models/payments.model")
const Course = require("../../models/courses.model");


// ----------------- GET DASHBOARD -----------------
exports.getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: "STUDENT" });
    const acceptedStudents = await User.countDocuments({
      role: "STUDENT",
      status: "ACCEPTED",
    });
    const rejectedStudents = await User.countDocuments({
      role: "STUDENT",
      status: "REJECTED",
    });

    const totalLecturers = await User.countDocuments({ role: "LECTURER" });

    const paidStudents = await Payment.countDocuments({ status: "PAID" });
    const unpaidStudents = await Payment.countDocuments({ status: "UNPAID" });

    const payments = {
      today: await Payment.aggregate([
        {
          $match: {
            createdAt: {
              $gte: new Date(new Date().setHours(0, 0, 0, 0)),
            },
          },
        },
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]).then(r => (r[0]?.total || 0)),

      month: await Payment.aggregate([
        {
          $match: {
            createdAt: {
              $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
            },
          },
        },
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]).then(r => (r[0]?.total || 0)),

      year: await Payment.aggregate([
        {
          $match: {
            createdAt: {
              $gte: new Date(new Date().getFullYear(), 0, 1),
            },
          },
        },
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]).then(r => (r[0]?.total || 0)),
    };

    res.json({
      totalStudents,
      acceptedStudents,
      rejectedStudents,
      totalLecturers,
      paidStudents,
      unpaidStudents,
      payments,
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// ------------------- GET ALL STUDENTS -------------------
exports.getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "STUDENT" }).select("-password");
    res.json(students);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ------------------- UPDATE STUDENT STATUS -------------------
exports.updateStudentAdmissionStatus = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { admissionStatus } = req.body; // Accepted | Rejected

    const student = await User.findById(studentId)
      .populate("studentDetails.programme")
      .populate("studentDetails.sessionAdmitted");

    if (!student || student.role !== "STUDENT") {
      return res.status(404).json({ message: "Student not found" });
    }

    // ------------------- Update admission status -------------------
    student.studentDetails.admissionStatus = admissionStatus;
    student.status = admissionStatus === "Accepted" ? "ACTIVE" : "REJECTED";

    // ------------------- Auto-align faculty & department -------------------
    if (admissionStatus === "Accepted" && student.studentDetails.programme) {
      const course = await Course.findById(student.studentDetails.programme)
        .populate("faculty")
        .populate("department");

      if (course) {
        student.studentDetails.faculty = course.faculty;
        student.studentDetails.department = course.department;
      }
    }

    await student.save();

    // ------------------- Prepare Email -------------------
    let emailSubject;
    let emailText;

    if (admissionStatus === "Accepted") {
      const facultyName = student.studentDetails.faculty?.name || "N/A";
      const departmentName = student.studentDetails.department?.name || "N/A";
      const programmeName = student.studentDetails.programme?.courseTitle || "N/A";
      const sessionName = student.studentDetails.sessionAdmitted?.name || "Current Academic Session";

      emailSubject = "Provisional Admission Offer";

      emailText = `Dear ${student.firstName} ${student.middleName || ""} ${student.surname},

We are pleased to inform you that your application for admission has been successfully approved.

You have been offered provisional admission into the institution for the ${sessionName} under the following programme of study:

Faculty: ${facultyName}
Department: ${departmentName}
Course: ${programmeName}

### Login Details
Email: ${student.email}
Password: ${student.surname.toLowerCase()}


Please proceed to the student portal to complete all remaining registration processes, including payment verification and course registration.

If you require further assistance, kindly contact the Admissions Office through the official portal.

Congratulations and welcome to the institution.

Yours faithfully,
Admissions Office
School Administration`;
    } else {
      emailSubject = "Admission Application Update";

      emailText = `Dear ${student.firstName} ${student.middleName || ""} ${student.surname},

Thank you for your interest in our institution and for submitting an application for admission.

After careful consideration, we regret to inform you that your application was not successful at this time.

We encourage you to reapply in a future academic session should you meet the admission requirements.

We wish you success in your future academic pursuits.

Kind regards,
Admissions Office
School Administration`;
    }

    // ------------------- Send Email -------------------
    await sendEmail({
      to: student.email,
      subject: emailSubject,
      text: emailText,
    });

    return res.status(200).json({
      message: `Student admission ${admissionStatus.toLowerCase()} successfully`,
    });

  } catch (error) {
    console.error("Update Student Admission Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ------------------- GET ALL LECTURERS -------------------

exports.getAllLecturers = async (req, res) => {
  try {
    // Include lecturerDetails & isApproved
    const lecturers = await User.find({ role: "LECTURER" })
      .select("email lecturerDetails isApproved") // ✅ include root-level isApproved
      .populate("lecturerDetails.faculty", "name")       // populate faculty name
      .populate("lecturerDetails.department", "name")    // populate department name
      .lean();

    res.json({ lecturers });
  } catch (err) {
    console.error("GET ALL LECTURERS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// ------------------- UPDATE LECTURER STATUS -------------------
exports.updateLecturerStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // Accepted | Rejected

    if (!["Accepted", "Rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const user = await User.findById(id);
    if (!user || user.role !== "LECTURER") {
      return res.status(404).json({ message: "Lecturer not found" });
    }

   // Update portfolio status
    user.lecturerDetails.portfolioStatus = status;

// 🔥 SYNC admin approval
     user.isApproved = status === "Accepted";

  await user.save();

    const fullName = `${user.lecturerDetails.firstName} ${
      user.lecturerDetails.middleName || ""
    } ${user.lecturerDetails.surname}`.trim();

    const emailSubject =
      status === "Accepted"
        ? "Lecturer Portfolio Approved"
        : "Lecturer Portfolio Review Outcome";

    const emailText =
      status === "Accepted"
        ? `Dear ${fullName},

Your academic portfolio has been reviewed and approved.

You will be assigned to a Faculty and Department shortly by the Admin.
Once assigned, you can generate your staff ID.

Email: ${user.email}
Password: ${user.lecturerDetails.surname.toLowerCase()}

Regards,
School Administration`
        : `Dear ${fullName},

We regret to inform you that your lecturer portfolio was not approved.

You may review and reapply in the future.

Regards,
School Administration`;

    // ✅ CORRECT sendEmail usage
    await sendEmail(user.email, emailSubject, emailText);

    res.json({ message: `Lecturer ${status.toLowerCase()} successfully` });
  } catch (err) {
    console.error("UPDATE LECTURER STATUS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// ------------------- ASSIGN LECTURER DEPARTMENT -------------------
exports.assignLecturerDepartment = async (req, res) => {
  try {
    const { lecturerId } = req.params;
    const { facultyId, departmentId } = req.body;

    if (!facultyId || !departmentId) {
      return res.status(400).json({
        message: "Faculty and Department are required",
      });
    }

    const lecturer = await User.findById(lecturerId);

    if (!lecturer || lecturer.role !== "LECTURER") {
      return res.status(404).json({ message: "Lecturer not found" });
    }

    /* ---------- MUST BE PORTFOLIO APPROVED ---------- */
    if (lecturer.lecturerDetails?.portfolioStatus !== "Accepted") {
      return res.status(403).json({
        message: "Lecturer portfolio has not been approved",
      });
    }

    /* ---------- MUST BE SYSTEM APPROVED ---------- */
    if (!lecturer.isApproved) {
      return res.status(403).json({
        message: "Lecturer is not system-approved",
      });
    }

    /* ---------- PREVENT RE-ASSIGNMENT ---------- */
    if (
      lecturer.lecturerDetails.faculty ||
      lecturer.lecturerDetails.department
    ) {
      return res.status(409).json({
        message:
          "This lecturer has already been assigned to a faculty and department",
      });
    }

    /* ---------- ASSIGN ---------- */
    lecturer.lecturerDetails.faculty = facultyId;
    lecturer.lecturerDetails.department = departmentId;

    await lecturer.save();

    res.json({
      message: "Lecturer assigned to faculty and department successfully",
    });
  } catch (err) {
    console.error("ASSIGN LECTURER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};




// ------------------- CREATE SUB-ADMIN -------------------
exports.createSubAdmin = async (req, res) => {
  try {
    const { email, password, firstName, surname } = req.body;

    // check if already exists
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Sub-admin already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // CREATE and STORE result
    const subAdmin = await User.create({
      email,
      password: hashedPassword,
      role: "SUB_ADMIN",
      firstName,
      surname,
    });

    res.status(201).json({
      message: "Sub-admin created successfully",
      subAdmin: {
        id: subAdmin._id,
        email: subAdmin.email,
        role: subAdmin.role,
      },
    });

  } catch (error) {
    console.error("Create sub-admin error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ------------------- APPROVE DEFERMENT -------------------
exports.approveDeferment = async (req, res) => {
  const { studentId, sessionId } = req.body;

  const student = await User.findById(studentId);
  if (!student) return res.status(404).json({ message: "Student not found" });

  student.studentDetails.deferments.push({
    session: sessionId,
    approved: true,
    reason: "Payment deferment approved",
  });

  await student.save();
  res.json({ message: "Deferment approved" });
};

// ------------------- PROBATION AND WITHDRAW -------------------
exports.checkProbationAndWithdraw = async (req, res) => {
  try {
    const students = await User.find({
      role: "STUDENT",
      "studentDetails.withdrawn.status": false,
    });

    const today = new Date();
    const updates = [];

    for (const s of students) {
      const sd = s.studentDetails;
      let actionTaken = false;
      let reason = "";

      // ---------------------------
      // 1️⃣ Deferment Expiry
      // ---------------------------
      if (sd.deferment?.approved && sd.deferment?.expiryDate) {
        const expiryDate = new Date(sd.deferment.expiryDate);
        if (today > expiryDate) {
          // Automatically withdraw
          reason = "Deferment period expired";
          actionTaken = true;
        }
      }

      // ---------------------------
      // 2️⃣ Academic Probation / CGPA
      // ---------------------------
      const cgpa = sd.cgpa || 0;
      const level = sd.level || 100;

      // Warning for 100L first semester
      if (level === 100 && sd.currentSemester === 1 && cgpa < 2.0) {
        reason = "CGPA below 2.0 — probation warning";
        actionTaken = false; // Warning only, no withdrawal yet
      }

      // Withdrawal if CGPA below crossing point after 2nd semester
      if (level > 100 && cgpa < (sd.crossingPoint || 2.0)) {
        reason = "CGPA lower than crossing point";
        actionTaken = true;
      }

      // ---------------------------
      // Apply withdrawal
      // ---------------------------
      if (actionTaken) {
        s.studentDetails.withdrawn = {
          status: true,
          reason,
          date: today,
        };
        await s.save();

        // Send email
        await sendEmail(
          s.email,
          "Withdrawal Notice",
          `Dear ${sd.surname} ${sd.firstName} ${sd.middleName},\n\nYou have been withdrawn from the school.\nReason: ${reason}\n\nBest regards,\nSchool Admin`
        );

        updates.push({ email: s.email, reason });
      }
    }

    res.status(200).json({
      message: "Probation and withdrawal check completed",
      totalChecked: students.length,
      updates,
    });
  } catch (err) {
    console.error("Probation/Withdrawal Check Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// ------------------- ADMIN WITHDRAWAL CONTROL -------------------
exports.withdrawStudent = async (req, res) => {
  const { studentId, reason } = req.body;

  const student = await User.findById(studentId);
  if (!student) return res.status(404).json({ message: "Student not found" });

  student.studentDetails.withdrawn = {
    status: true,
    reason: reason || "You violated the school rules",
  };

  await student.save();
  res.json({ message: "Student withdrawn successfully" });
};

