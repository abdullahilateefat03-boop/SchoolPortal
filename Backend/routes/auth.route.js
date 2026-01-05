const express = require("express");
const router = express.Router();

const authController = require("../controllers/admin/auth.controller");
const uploadLecturerFiles = require("../utils/fileupload");



// LOGIN
router.post("/login", authController.login);

// REGISTER STUDENT
router.post(
  "/register-student",
  uploadLecturerFiles.single("passport"),
  authController.registerStudent
);

// REGISTER LECTURER
router.post(
  "/register-lecturer",
  uploadLecturerFiles.fields([
    { name: "passport", maxCount: 1 },
    { name: "cv", maxCount: 1 },
  ]),
  authController.registerLecturer
);




module.exports = router;

