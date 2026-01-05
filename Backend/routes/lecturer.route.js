const express = require("express");
const router = express.Router();
const {
  getDashboard,
  generateLecturerId
} = require("../controllers/lecturer/lecturer.controller");
const { verifyToken } = require("../middlewares/auth.middleware");
const { authorizeRoles } = require("../middlewares/role.middleware");

router.get("/dashboard", verifyToken, authorizeRoles("LECTURER"), getDashboard);

router.post("/generate-staff-id", verifyToken, authorizeRoles("LECTURER"), generateLecturerId);


module.exports = router;





