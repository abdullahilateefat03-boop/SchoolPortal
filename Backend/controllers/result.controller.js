const Result = require("../models/results.model.");
const Course = require("../models/courses.model");
const csv = require("csv-parser");


/* ------------------ Grade Utility ------------------ */
const calculateGrade = (score) => {
  if (score >= 70) return { grade: "A", gp: 5 };
  if (score >= 60) return { grade: "B", gp: 4 };
  if (score >= 50) return { grade: "C", gp: 3 };
  if (score >= 45) return { grade: "D", gp: 2 };
  if (score >= 40) return { grade: "E", gp: 1 };
  return { grade: "F", gp: 0 };
};

/* ------------------ LECTURER: Upload CSV ------------------ */
exports.uploadResultCSV = async (req, res) => {
  try {
    const { courseId, session, level, semester } = req.body;

    if (!req.file)
      return res.status(400).json({ message: "CSV file required" });

    const course = await Course.findById(courseId);
    if (!course)
      return res.status(404).json({ message: "Course not found" });

    // 🔐 Lecturer can only upload for own course
    if (String(course.lecturer) !== String(req.user._id)) {
      return res.status(403).json({ message: "Unauthorized course upload" });
    }

    // 🔍 Find or create result per academic context
    let resultDoc = await Result.findOne({
      course: courseId,
      session,
      level,
      semester,
    });

    if (!resultDoc) {
      resultDoc = await Result.create({
        course: courseId,
        lecturer: req.user._id,
        session,
        level,
        semester,
        scores: [],
        published: false,
      });
    }

    // Preserve existing scores
    const scoresMap = new Map(
      resultDoc.scores.map((s) => [String(s.student), s])
    );

    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", (row) => {
        const ca = Number(row.ca);
        const exam = Number(row.exam);
        const finalScore = ca + exam;
        const { grade, gp } = calculateGrade(finalScore);

        scoresMap.set(String(row.studentId), {
          student: row.studentId,
          ca,
          exam,
          finalScore,
          grade,
          gp,
        });
      })
      .on("end", async () => {
        resultDoc.scores = Array.from(scoresMap.values());
        await resultDoc.save();

        res.status(200).json({
          message: "Results uploaded successfully (Pending approval)",
        });
      });
  } catch (error) {
    console.error("RESULT UPLOAD ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ------------------ ADMIN: View Unpublished ------------------ */
exports.getUnpublishedResults = async (req, res) => {
  try {
    const results = await Result.find({ published: false })
      .populate("course", "courseCode courseTitle unit")
      .populate("lecturer", "surname firstName");

    res.status(200).json({ results });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ------------------ ADMIN: Publish ------------------ */
exports.publishResults = async (req, res) => {
  try {
    const { resultIds } = req.body;

   await Result.updateMany(
  {
    _id: { $in: resultIds },
    published: false
  },
  {
    $set: {
      published: true,
      publishedAt: new Date(),
      publishedBy: req.user._id
    }
  }
);

    res.status(200).json({ message: "Results published successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ------------------ STUDENT: View Own Results ------------------ */
exports.getStudentResults = async (req, res) => {
  try {
    const studentId = req.user._id;

    const results = await Result.find({
      published: true,
      scores: { $elemMatch: { student: studentId } },
    }).populate("course", "courseCode courseTitle unit");

    let totalPoints = 0;
    let totalUnits = 0;

    const formatted = results.map((r) => {
      const score = r.scores.find(
        (s) => String(s.student) === String(studentId)
      );

      totalPoints += score.gp * r.course.unit;
      totalUnits += r.course.unit;

      return {
        courseCode: r.course.courseCode,
        courseTitle: r.course.courseTitle,
        unit: r.course.unit,
        ca: score.ca,
        exam: score.exam,
        finalScore: score.finalScore,
        grade: score.grade,
        session: r.session,
        level: r.level,
        semester: r.semester,
      };
    });

    const cgpa = totalUnits
      ? (totalPoints / totalUnits).toFixed(2)
      : "0.00";

    res.status(200).json({ results: formatted, cgpa });
  } catch (error) {
    console.error("STUDENT RESULT ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ------------------ LECTURER: View Own Course Results ------------------
exports.getLecturerResults = async (req, res) => {
  try {
    const lecturerId = req.user._id;
    const results = await Result.find({ lecturer: lecturerId })
      .populate("course", "courseCode courseTitle unit")
      .populate("scores.student", "firstName surname studentDetails.matricNumber email");

    res.status(200).json({ results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};