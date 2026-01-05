// routes/department.route.js
const express = require("express");
const router = express.Router();
const departmentController = require("../controllers/admin/department.controller");
const { verifyToken } = require("../middlewares/auth.middleware");
const { authorizeRoles } = require("../middlewares/role.middleware");

// ------------------- CREATE DEPARTMENT -------------------
router.post(
  "/",
  verifyToken,
  authorizeRoles("MAIN_ADMIN"),
  departmentController.createDepartment
);

// ------------------- GET ALL DEPARTMENTS -------------------
router.get(
  "/",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  departmentController.getAllDepartments
);

// ------------------- UPDATE DEPARTMENT -------------------
router.put(
  "/:id",
  verifyToken,
  authorizeRoles("MAIN_ADMIN"),
  departmentController.updateDepartment
);

// ------------------- DELETE DEPARTMENT -------------------
router.delete(
  "/:id",
  verifyToken,
  authorizeRoles("MAIN_ADMIN"),
  departmentController.deleteDepartment
);

module.exports = router;
