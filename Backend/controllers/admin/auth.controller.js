const User = require("../../models/users.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ---------------- LOGIN ----------------
exports.login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 🔍 Find user by email / matric number / staff ID
    const user = await User.findOne({
      $or: [
        { email: identifier },
        { "studentDetails.matricNumber": identifier },
        { "lecturerDetails.staffId": identifier },
      ],
    }).select("+password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // =======================
    // STUDENT WITHDRAWN CHECK
    // =======================
    if (user.role === "STUDENT" && user.studentDetails?.withdrawn?.status) {
      return res.status(403).json({
        message: "You cannot login",
        reason: user.studentDetails.withdrawn.reason,
      });
    }

    // =======================
    // LECTURER STATUS CHECK
    // =======================
    if (user.role === "LECTURER") {
      const status = user.lecturerDetails?.portfolioStatus;

      if (status === "Under review") {
        return res.status(403).json({
          message: "Your account is still under review",
        });
      }

      if (status === "Rejected") {
        return res.status(403).json({
          message: "Your account has been rejected",
        });
      }
    }

    // =======================
    // PASSWORD CHECK
    // =======================
    let isMatch = false;

    if (user.role === "MAIN_ADMIN" || user.role === "SUB_ADMIN") {
      // 🔐 fixed admin password
      isMatch = password === "admin123";
    } else {
      // 🔐 student & lecturer
      isMatch = await bcrypt.compare(password.trim(), user.password);
    }

    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect password" });
    }

    // =======================
    // JWT TOKEN
    // =======================
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // =======================
    // RESPONSE
    // =======================
    res.status(200).json({
      message: "Login successful",
      token,
      role: user.role,
      userId: user._id,

      firstName:
        user.studentDetails?.firstName ||
        user.lecturerDetails?.firstName ||
        user.firstName,

      surname:
        user.studentDetails?.surname ||
        user.lecturerDetails?.surname ||
        user.surname,

      mustChangePassword: false, // 🔥 disabled for now
    });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------- REGISTER STUDENT ----------------
exports.registerStudent = async (req, res) => {
  try {
    const {
      surname,
      firstName,
      middleName,
      email,
      phone,
      modeOfStudy,
      modeOfEntry,
    } = req.body;

    
    if (!req.file) {
      return res.status(400).json({ message: "Passport is required" });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(surname.toLowerCase(), 10);

    const newStudent = new User({
      role: "STUDENT",
      email,
      password: hashedPassword,

      studentDetails: {
        surname,
        firstName,
        middleName,
        phone,
        modeOfStudy,
        modeOfEntry,
        passport: req.file.path,
      },
    });

    await newStudent.save();

    res.status(201).json({
      message: "Student registered successfully",
    });
  } catch (err) {
    console.error("STUDENT REGISTER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------- REGISTER LECTURER ----------------
exports.registerLecturer = async (req, res) => {
  try {
    const {
      surname,
      firstName,
      middleName,
      email,
      phone,
      highestQualification,
      academicTitle,
      professionalTitle,
      honorific,
      yearsOfExperience,
    } = req.body;

    // ✅ Required uploads
    if (!req.files?.passport || !req.files?.cv) {
      return res.status(400).json({
        message: "Passport photograph and CV are required",
      });
    }

    // ✅ Prevent duplicate email
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // ✅ Default password = surname (lowercase)
    const hashedPassword = await bcrypt.hash(surname.toLowerCase(), 10);

    const newLecturer = new User({
      role: "LECTURER",
      email,
      password: hashedPassword,

      lecturerDetails: {
        surname,
        firstName,
        middleName,
        phone,
        honorific,
        highestQualification,   // ✅ NEW FIELD
        academicTitle,          // ✅ NEW FIELD
        professionalTitle,      // ✅ OPTIONAL
        yearsOfExperience,

        passport: req.files.passport[0].path.replace(/\\/g, "/"),
        cv: req.files.cv[0].path.replace(/\\/g, "/"),

        portfolioStatus: "Under review",
      },
    });

    await newLecturer.save();

    res.status(201).json({
      message: "Lecturer registered successfully and pending approval",
    });
  } catch (err) {
    console.error("REGISTER LECTURER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

