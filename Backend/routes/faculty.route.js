// routes/faculty.route.js
const express = require("express");
const router = express.Router();
const facultyController = require("../controllers/admin/faculty.controller");
const { verifyToken } = require("../middlewares/auth.middleware");
const { authorizeRoles } = require("../middlewares/role.middleware");

// ------------------- CREATE FACULTY -------------------
router.post(
  "/create",
  verifyToken,
  authorizeRoles("MAIN_ADMIN"),
  facultyController.createFaculty
);

// ------------------- GET ALL FACULTIES -------------------
router.get(
  "/all",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  facultyController.getAllFaculties
);

// ------------------- UPDATE FACULTY -------------------
router.put(
  "/:id",
  verifyToken,
  authorizeRoles("MAIN_ADMIN"),
  facultyController.updateFaculty
);

// ------------------- DELETE FACULTY -------------------
router.delete(
  "/:id",
  verifyToken,
  authorizeRoles("MAIN_ADMIN"),
  facultyController.deleteFaculty
);

module.exports = router;
