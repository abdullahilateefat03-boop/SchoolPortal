const express = require("express");
const router = express.Router();

const {
  getNotices,
  createNotice,
  deleteNotice,
  markNoticeAsRead,
  getUnreadCount,
} = require("../controllers/admin/notice.controller");

const { verifyToken } = require("../middlewares/auth.middleware");
const { authorizeRoles } = require("../middlewares/role.middleware");

/* ======================
   READ NOTICES
====================== */
router.get("/", verifyToken, getNotices);

/* ======================
   UNREAD COUNT (🔔 badge)
====================== */
router.get("/unread/count", verifyToken, getUnreadCount);

/* ======================
   MARK AS READ
====================== */
router.post("/:id/read", verifyToken, markNoticeAsRead);

/* ======================
   ADMIN ONLY
====================== */
router.post("/", verifyToken, authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"), createNotice);
router.delete("/:id", verifyToken, authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"), deleteNotice);

module.exports = router;
