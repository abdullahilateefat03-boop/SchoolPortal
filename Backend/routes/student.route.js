const express = require("express");
const router = express.Router();

const studentController = require("../controllers/student/student.controller");
const { verifyToken } = require("../middlewares/auth.middleware");
const { authorizeRoles } = require("../middlewares/role.middleware");
const upload = require("../");

// Protect all student routes
router.use(verifyToken, authorizeRoles("STUDENT"));

/* =========================
   DASHBOARD
========================= */
router.get("/dashboard", studentController.getDashboard);

/* =========================
   MATRIC NO
========================= */
router.put("/generate-matric", studentController.generateMatric);



module.exports = router;
