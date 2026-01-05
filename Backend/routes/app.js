const express = require("express");
const router = express.Router();

// Import child routes
const authRoutes = require("./auth.route");
const adminRoutes = require("./admin.route");
const studentRoutes = require("./student.route");
const courseRoutes = require("./course.route");
const paymentRoutes = require("./payment.route");
const resultRoutes = require("./result.route");
const noticeRoutes = require("./notice.routes");
const facultyRoutes = require("./faculty.route");
const departmentRoutes = require("./department.route");
const sessionRoutes = require("./session.route")
const lecturerRoutes = require("./lecturer.route")



// Make sure authRoutes and adminRoutes are valid routers
router.use("/auth", authRoutes);    // ✅ authRoutes must be a router
router.use("/admin", adminRoutes);  // ✅ adminRoutes must be a router
router.use("/student", studentRoutes);
router.use("/lecturer", lecturerRoutes);
router.use("/courses", courseRoutes);
router.use("/payments", paymentRoutes);
router.use("/results", resultRoutes);
router.use("/notices", noticeRoutes);
router.use("/faculty", facultyRoutes);
router.use("/department", departmentRoutes);
router.use("/session", sessionRoutes)



module.exports = router; // ✅ export the router
