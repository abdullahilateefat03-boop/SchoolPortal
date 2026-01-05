const Course = require("../models/courses.model");
const User = require("../models/users.model");
const Session = require("../models/session.model");


// ==========================
// ADMIN / SUB-ADMIN
// ==========================

// Create course
exports.createCourse = async (req, res) => {
  try {
    const {
      courseCode,
      courseTitle,
      unit,
      level,
      semester,
      status,
      department,
      faculty,
      session
    } = req.body;

    // Basic validation
    if (
      !courseCode ||
      !courseTitle ||
      !unit ||
      !level ||
      !semester ||
      !department ||
      !faculty ||
      !session
    ) {
      return res.status(400).json({
        message: "All required fields must be provided"
      });
    }

    const validStatus = ["C", "R", "E"];

if (status && !validStatus.includes(status)) {
  return res.status(400).json({ message: "Invalid course status" });
}

    const course = await Course.create({
      courseCode,
      courseTitle,
      unit,
      level,
      semester,
      status, // COMPULSORY | REQUIRED | ELECTIVE
      department,
      faculty,
      session,
    });

    res.status(201).json(course);
  } catch (error) {
    console.error("CREATE COURSE ERROR:", error);

    if (error.code === 11000) {
      return res.status(400).json({
        message: "Course already exists for this department and session"
      });
    }

    res.status(500).json({ message: error.message });
  }
};

// Assign lecturer to course
exports.assignLecturer = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { lecturerId } = req.body;

    const lecturer = await User.findById(lecturerId);
    if (!lecturer) {
      return res.status(404).json({ message: "Lecturer not found" });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    course.lecturer = lecturerId;
    await course.save();

    // 🔥 POPULATE before returning
    const populatedCourse = await Course.findById(courseId)
  .populate({
    path: "lecturer",
    select: "lecturerDetails",
  });

    res.status(200).json({
      success: true,
      course: populatedCourse,
    });
  } catch (error) {
    console.error("ASSIGN LECTURER ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ===============================
// GET APPROVED LECTURERS (ADMIN)
// ===============================
exports.getApprovedLecturers = async (req, res) => {
  try {
    const lecturers = await User.find({
      role: "LECTURER",
      "lecturerDetails.portfolioStatus": "Accepted",
    }).select(
      "lecturerDetails.firstName lecturerDetails.surname lecturerDetails.professionalTitle lecturerDetails.honorific"
    );

    // flatten response
    const formatted = lecturers.map(l => ({
      _id: l._id,
      firstName: l.lecturerDetails.firstName,
      surname: l.lecturerDetails.surname,
      professionalTitle: l.lecturerDetails.professionalTitle,
      honorific: l.lecturerDetails.honorific,
    }));

    res.status(200).json({ lecturers: formatted });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch approved lecturers" });
  }
};

// Activate registration
exports.activateCourseReg = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    course.registrationActive = true;
    await course.save();

    res.json({ message: "Course registration activated", course });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// Deactivate registration
exports.deactivateCourseReg = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    course.registrationActive = false;
    await course.save();

    res.json({ message: "Course registration deactivated", course });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// Set global registration deadline
exports.setGlobalRegistrationDeadline = async (req, res) => {
  const { deadline } = req.body;

  if (!deadline) {
    return res.status(400).json({ message: "Deadline is required" });
  }

  try {
    // Update all courses
    await Course.updateMany(
      {}, // match all courses
      { registrationDeadline: deadline, registrationActive: true }
    );

    res.json({ message: "Global registration deadline set successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while setting deadline" });
  }
};


// ==========================
// STUDENT
// ==========================

// Register courses (MAX 10)
exports.registerCourses = async (req, res) => {
  try {
    const { courseIds } = req.body;
    const student = await User.findById(req.user.id);

    if (!student || student.role !== "STUDENT") {
      return res.status(403).json({ message: "Unauthorized" });
    }

    // Existing registered courses
    const alreadyRegistered = student.studentDetails.courses || [];

    if (alreadyRegistered.length + courseIds.length > 10) {
      return res.status(400).json({ message: "You can register a maximum of 10 courses" });
    }

    // Fetch valid courses
    const courses = await Course.find({
      _id: { $in: courseIds },
      registrationActive: true
    });

    if (!courses.length) {
      return res.status(400).json({ message: "No active courses selected" });
    }

    // Deadline enforcement
    const now = new Date();
    const expired = courses.find(
      c => c.registrationDeadline && now > c.registrationDeadline
    );

    if (expired) {
      return res.status(400).json({
        message: `Registration closed for ${expired.courseCode}`
      });
    }

    // Add without duplication
    const newCourseIds = courses
      .map(c => c._id.toString())
      .filter(id => !alreadyRegistered.includes(id));

    student.studentDetails.courses.push(...newCourseIds);
    await student.save();

    res.json({ message: "Courses registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// Get student's courses with sessions
exports.getMyCourses = async (req, res) => {
  try {
    const student = await User.findById(req.user.id);
    if (!student || student.role !== "STUDENT") return res.status(403).json({ message: "Unauthorized" });

    const courses = await Course.find({ _id: { $in: student.studentDetails.courses } })
      .populate("session", "name startDate endDate")
      .populate("lecturer", "firstName surname");

    res.json({ courses });
  } catch (err) {
    console.error("GET MY COURSES ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get lecturer courses with sessions
exports.getLecturerCourses = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user || user.role !== "LECTURER") return res.status(403).json({ message: "Unauthorized" });

    const courses = await Course.find({ lecturer: user._id })
      .populate("session", "name startDate endDate")
       .populate("department", "name");

    res.json({ courses });
  } catch (err) {
    console.error("GET LECTURER COURSES ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// ==========================
// ADMIN / LECTURER
// ==========================

// Get all courses
exports.getAllCourses = async (req, res) => {
  try {
   const courses = await Course.find()
  .populate({
    path: "lecturer",
    select: "lecturerDetails",
  })


    res.status(200).json({
      success: true,
      courses,
    });
  } catch (error) {
    console.error("GET COURSES ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ------------------ LECTURER: Get Students Per Course ------------------
exports.getStudentsForLecturerCourses = async (req, res) => {
  try {
    const lecturerId = req.user._id;

    // 1️⃣ Get courses assigned to this lecturer
    const courses = await Course.find({ lecturer: lecturerId })
      .select("_id courseCode courseTitle");

    if (!courses.length) {
      return res.json({ courses: [] });
    }

    const courseIds = courses.map(c => c._id);

    // 2️⃣ Get students registered for these courses
    const students = await User.find({
      role: "STUDENT",
      "studentDetails.courses": { $in: courseIds }
    }).select(
      "surname firstName lastName studentDetails.courses studentDetails.matricNumber"
    );

    // 3️⃣ Attach students to each course
    const formatted = courses.map(course => ({
      _id: course._id,
      courseCode: course.courseCode,
      courseTitle: course.courseTitle,
      students: students.filter(s =>
        s.studentDetails.courses
          .map(id => id.toString())
          .includes(course._id.toString())
      ),
    }));

    res.status(200).json({ courses: formatted });
  } catch (error) {
    console.error("LECTURER STUDENT FETCH ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};
