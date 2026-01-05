const express = require("express");
const router = express.Router();

// middlewares
const { verifyToken } = require("../middlewares/auth.middleware");
const { authorizeRoles } = require("../middlewares/role.middleware");

// controller
const adminController = require("../controllers/admin/admin.controller");

/* ===============================
   DASHBOARD
================================ */
router.get(
  "/dashboard",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  adminController.getDashboardStats
);

/* ===============================
   STUDENTS
================================ */
router.get(
  "/students",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  adminController.getStudents
);

router.put(
  "/students/:studentId/admission",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  adminController.updateStudentAdmissionStatus
);

/* ===============================
   LECTURERS
================================ */
router.get(
  "/lecturers",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  adminController.getAllLecturers
);

router.put(
  "/lecturers/:id/status",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  adminController.updateLecturerStatus
);

// Assign Faculty & Department
router.put(
  "/lecturers/:lecturerId/assign",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  adminController.assignLecturerDepartment
);

/* ===============================
   SUB-ADMIN
================================ */
router.post(
  "/sub-admin",
  verifyToken,
  authorizeRoles("MAIN_ADMIN"),
  adminController.createSubAdmin
);

/* ===============================
   DEFERMENT
================================ */
router.post(
  "/deferment/approve",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  adminController.approveDeferment
);

/* ===============================
   PROBATION & WITHDRAWAL (SYSTEM)
================================ */
router.post(
  "/students/probation-check",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  adminController.checkProbationAndWithdraw
);

/* ===============================
   ADMIN MANUAL WITHDRAWAL
================================ */
router.post(
  "/students/withdraw",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  adminController.withdrawStudent
);

module.exports = router;
