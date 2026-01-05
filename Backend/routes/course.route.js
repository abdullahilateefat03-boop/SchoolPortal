const express = require("express");
const router = express.Router();
const courseController = require("../controllers/course.controller");
const { verifyToken} = require("../middlewares/auth.middleware");
const {authorizeRoles} = require("../middlewares/role.middleware")

// ----------------- ADMIN / SUB-ADMIN -----------------
router.post(
  "/create",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB-ADMIN"),
  courseController.createCourse
);

router.post(
  "/assign-lecturer/:courseId",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB-ADMIN"),
  courseController.assignLecturer
);

router.get(
  "/lecturers/approved",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB-ADMIN"),
  courseController.getApprovedLecturers
);

router.patch(
  "/activate/:courseId",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB-ADMIN"),
  courseController.activateCourseReg
);

router.patch(
  "/deactivate/:courseId",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB-ADMIN"),
  courseController.deactivateCourseReg
);

router.patch(
  "/set-global-deadline",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB-ADMIN"),
  courseController.setGlobalRegistrationDeadline
);

// ----------------- STUDENT -----------------
router.post(
  "/register",
  verifyToken,
  authorizeRoles("STUDENT"),
  courseController.registerCourses
);

router.get(
  "/my-courses",
  verifyToken,
  authorizeRoles("STUDENT"),
  courseController.getMyCourses
);

// ----------------- LECTURER -----------------
router.get(
  "/lecturer-courses",
  verifyToken,
  authorizeRoles("LECTURER"),
  courseController.getLecturerCourses
);

router.get(
  "/lecturer/students",
  verifyToken,
  authorizeRoles("LECTURER"),
  courseController.getStudentsForLecturerCourses
);

// ----------------- ADMIN / LECTURER -----------------
router.get(
  "/all",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  courseController.getAllCourses
);

module.exports = router;
