import { Plus, X, Trash2, Circle } from "lucide-react";
import { useEffect, useState } from "react";
import {
  fetchNotices,
  createNotice,
  deleteNotice,
  markAsRead,
  getUnreadCount,
} from "../../api/noticeApi";
import { connectSocket } from "../../Helper/socket";
import "./NoticeBoard.css";

const NoticeBoard = () => {
  // ✅ USE sessionStorage (NOT localStorage)
  const storedUser = sessionStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  // ✅ SAFE role check
  const isAdmin = user
    ? ["MAIN_ADMIN", "SUB_ADMIN"].includes(user.role)
    : false;

  const [notices, setNotices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: "", message: "" });
  const [unreadCount, setUnreadCount] = useState(0);

  /* ====================== LOAD NOTICES ====================== */
  const loadNotices = async () => {
    try {
      const data = await fetchNotices();
      setNotices(data);

      if (!isAdmin) {
        const count = await getUnreadCount();
        setUnreadCount(count.unread);
      }
    } catch (err) {
      console.error("NOTICE LOAD ERROR:", err);
    }
  };

  useEffect(() => {
    if (!user) return; // ⛔ prevent crash before user loads

    loadNotices();

    const socket = connectSocket();
    if (!socket) return;

    socket.on("new-notice", (notice) => {
      setNotices((prev) => [notice, ...prev]);
      if (!isAdmin) {
        setUnreadCount((prev) => prev + 1);
      }
    });

    return () => {
      socket.off("new-notice");
    };
  }, [isAdmin, user]);

  /* ====================== CREATE NOTICE ====================== */
  const handleCreate = async () => {
    if (!form.title || !form.message) return;

    try {
      const newNotice = await createNotice(form);
      setNotices((prev) => [newNotice, ...prev]);
      setForm({ title: "", message: "" });
      setShowModal(false);
    } catch (err) {
      alert("Failed to create notice");
    }
  };

  /* ====================== DELETE NOTICE ====================== */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this notice?")) return;

    try {
      await deleteNotice(id);
      setNotices((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      alert("Failed to delete notice");
    }
  };

  /* ====================== MARK AS READ ====================== */
  const handleMarkRead = async (id) => {
    try {
      await markAsRead(id);
      setNotices((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );
      setUnreadCount((prev) => Math.max(prev - 1, 0));
    } catch (err) {
      console.error(err);
    }
  };

  // ⛔ HARD STOP if user not loaded
  if (!user) return null;

  return (
    <div className={`notice-board ${user.role.toLowerCase()}`}>
      {/* Header */}
      <div className="notice-header">
        <h3>Notice Board</h3>

        {isAdmin && (
          <button className="btn-add" onClick={() => setShowModal(true)}>
            <Plus size={18} /> New Notice
          </button>
        )}

        {!isAdmin && unreadCount > 0 && (
          <span className="unread-count">{unreadCount}</span>
        )}
      </div>

      {/* Notices List */}
      <div className="notice-list">
        {notices.length === 0 && (
          <p className="no-notice">No notices yet</p>
        )}

        {notices.map((n) => (
          <div key={n._id} className="notice-item">
            <div className="notice-info">
              <h4>{n.title}</h4>
              <p>{n.message}</p>
              <span className="notice-date">
                {new Date(n.createdAt).toLocaleString()}
              </span>
            </div>

            <div className="actions">
              {!isAdmin && !n.isRead && (
                <button
                  className="btn-mark-read"
                  onClick={() => handleMarkRead(n._id)}
                >
                  <Circle size={16} /> Mark as read
                </button>
              )}

              {isAdmin && (
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(n._id)}
                >
                  <Trash2 size={16} /> Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && isAdmin && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h4>Create Notice</h4>
              <button className="close" onClick={() => setShowModal(false)}>
                <X size={18} />
              </button>
            </div>

            <input
              type="text"
              placeholder="Title"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />

            <textarea
              placeholder="Message"
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
            />

            <button className="btn-publish" onClick={handleCreate}>
              Publish
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoticeBoard;
