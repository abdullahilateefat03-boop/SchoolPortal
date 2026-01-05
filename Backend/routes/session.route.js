const express = require("express");
const router = express.Router();
const sessionController = require("../controllers/admin/session.controller");
const { verifyToken } = require("../middlewares/auth.middleware");
const { authorizeRoles } = require("../middlewares/role.middleware");

// ---------- Admin Routes ----------
router.post("/", verifyToken, authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"), sessionController.createSession);
router.get("/", verifyToken, authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"), sessionController.getAllSessions);
router.put("/:id", verifyToken, authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"), sessionController.updateSession);
router.delete("/:id", verifyToken, authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"), sessionController.deleteSession);

// ---------- Student & Lecturer Routes ----------
router.get("/user", verifyToken, sessionController.getUserSessions);

module.exports = router;
