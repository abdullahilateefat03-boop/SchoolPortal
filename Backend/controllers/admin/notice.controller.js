const Notice = require("../../models/notice.model");
const NoticeRead = require("../../models/noticeread.model");
const { getIO } = require("../../socket");

/* ======================
   GET NOTICES (ALL USERS)
====================== */
const getNotices = async (req, res) => {
  try {
    const userId = req.user?.id;
    const notices = await Notice.find().sort({ createdAt: -1 });

    let readNotices = [];
    if (userId) {
      readNotices = await NoticeRead.find({ userId }).select("noticeId");
    }

    const readIds = readNotices.map((r) => r.noticeId.toString());

    const response = notices.map((n) => ({
      ...n.toObject(),
      isRead: readIds.includes(n._id.toString()),
    }));

    res.json(response);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch notices" });
  }
};

/* ======================
   CREATE NOTICE (ADMIN)
====================== */
const createNotice = async (req, res) => {
  try {
    const { title, message } = req.body;

    if (!title || !message) {
      return res.status(400).json({ message: "All fields required" });
    }

    const notice = await Notice.create({
      title,
      message,
      createdBy: req.user.role,
    });

    // 🔔 REAL-TIME NOTIFICATION
    const io = getIO();
    io.to("STUDENT").emit("new-notice", notice);
    io.to("LECTURER").emit("new-notice", notice);

    res.status(201).json(notice);
  } catch (error) {
    res.status(500).json({ message: "Failed to create notice" });
  }
};

/* ======================
   MARK AS READ
====================== */
const markNoticeAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

      await NoticeRead.findOneAndUpdate(
      { noticeId: id, userId },
      { role: req.user.role },
      { upsert: true, new: true }
    );
    // 🔔 REAL-TIME: notify this user to decrement bell
    const io = getIO();
    io.to(userId).emit("notice-read", id);

    res.json({ message: "Notice marked as read" });
  } catch (error) {
    res.status(500).json({ message: "Failed to mark as read" });
  }
};

/* ======================
   UNREAD COUNT
====================== */
const getUnreadCount = async (req, res) => {
  try {
    const userId = req.user.id;

    const readIds = await NoticeRead.find({ userId }).distinct("noticeId");

    const unread = await Notice.countDocuments({
      _id: { $nin: readIds },
    });

    res.json({ unread });
  } catch (error) {
    res.status(500).json({ message: "Failed to get unread count" });
  }
};
/* ======================
   DELETE NOTICE (ADMIN)
====================== */
const deleteNotice = async (req, res) => {
  await Notice.findByIdAndDelete(req.params.id);
  await NoticeRead.deleteMany({ noticeId: req.params.id });
  res.json({ message: "Notice deleted" });
};

module.exports = {
  getNotices,
  createNotice,
  deleteNotice,
  markNoticeAsRead,
  getUnreadCount,
};
