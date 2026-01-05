const Session = require("../../models/session.model");
const Course = require("../../models/courses.model");
const User = require("../../models/users.model");

// ---------------- Admin: CREATE SESSION ----------------
exports.createSession = async (req, res) => {
  try {
    const { name, startDate, endDate, isActive } = req.body;

    if (!name) return res.status(400).json({ message: "Session name required" });

    const existing = await Session.findOne({ name });
    if (existing) return res.status(400).json({ message: "Session already exists" });

    // If isActive is true, deactivate other sessions
    if (isActive) await Session.updateMany({}, { isActive: false });

    const session = await Session.create({ name, startDate, endDate, isActive });

    res.status(201).json({ message: "Session created", session });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------- Admin: GET ALL SESSIONS ----------------
exports.getAllSessions = async (req, res) => {
  try {
    const sessions = await Session.find().sort({ startDate: -1 });
    res.json({ sessions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------- Admin: UPDATE SESSION ----------------
exports.updateSession = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, startDate, endDate, isActive } = req.body;

    const session = await Session.findById(id);
    if (!session) return res.status(404).json({ message: "Session not found" });

    if (name) session.name = name;
    if (startDate) session.startDate = startDate;
    if (endDate) session.endDate = endDate;
    if (typeof isActive === "boolean") {
      if (isActive) await Session.updateMany({}, { isActive: false });
      session.isActive = isActive;
    }

    await session.save();
    res.json({ message: "Session updated", session });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------- Admin: DELETE SESSION ----------------
exports.deleteSession = async (req, res) => {
  try {
    const { id } = req.params;
    const session = await Session.findById(id);
    if (!session) return res.status(404).json({ message: "Session not found" });

    await session.deleteOne();
    res.json({ message: "Session deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------- STUDENT & LECTURER: GET RELEVANT SESSIONS ----------------
exports.getUserSessions = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate({
      path: "studentDetails.courses lecturerDetails.courses",
      populate: { path: "session", model: "Session" }
    });

    let sessions = [];

    if (user.role === "STUDENT") {
      const studentCourses = await Course.find({ _id: { $in: user.studentDetails.courses } }).populate("session");
      sessions = studentCourses.map(c => c.session);
    } else if (user.role === "LECTURER") {
      const lecturerCourses = await Course.find({ lecturer: user._id }).populate("session");
      sessions = lecturerCourses.map(c => c.session);
    } else {
      return res.status(403).json({ message: "Access denied" });
    }

    // Remove duplicates
    const uniqueSessions = Array.from(new Set(sessions.map(s => s._id.toString()))).map(id =>
      sessions.find(s => s._id.toString() === id)
    );

    res.json({ sessions: uniqueSessions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
