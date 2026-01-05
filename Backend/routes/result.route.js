const express = require("express");
const router = express.Router();
const multer = require("multer");

const resultController = require("../controllers/result.controller");
const { verifyToken } = require("../middlewares/auth.middleware");
const { authorizeRoles } = require("../middlewares/role.middleware");

/* ---------------- Multer ---------------- */
const storage = multer.diskStorage({
  destination: "uploads/results",
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

/* ---------------- Lecturer ---------------- */
router.post(
  "/upload/csv",
  verifyToken,
  authorizeRoles("LECTURER"),
  upload.single("file"),
  resultController.uploadResultCSV
);

/* ---------------- Admin ---------------- */
router.get(
  "/unpublished",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  resultController.getUnpublishedResults
);

router.patch(
  "/publish",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  resultController.publishResults
);

/* ---------------- Student ---------------- */
router.get(
  "/my-results",
  verifyToken,
  authorizeRoles("STUDENT"),
  resultController.getStudentResults
);

// LECTURER: View results of courses they teach
router.get(
  "/lecturer-results",
  verifyToken,
  authorizeRoles("LECTURER"),
  resultController.getLecturerResults
);
module.exports = router;
