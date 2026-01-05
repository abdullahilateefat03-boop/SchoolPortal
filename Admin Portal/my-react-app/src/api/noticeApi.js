import api from "./axios"; // your pre-configured axios instance

/* =========================
   FETCH ALL NOTICES (AUTH REQUIRED)
========================= */
export const fetchNotices = async () => {
  try {
    const res = await api.get("/notices"); // instance already has baseURL and token
    return res.data;
  } catch (err) {
    console.error("Failed to load notices", err);
    throw err;
  }
};

/* =========================
   CREATE NOTICE (ADMIN)
========================= */
export const createNotice = async (data) => {
  try {
    const res = await api.post("/notices", data);
    return res.data;
  } catch (err) {
    console.error("Failed to create notice", err);
    throw err;
  }
};

/* =========================
   DELETE NOTICE (ADMIN)
========================= */
export const deleteNotice = async (id) => {
  try {
    const res = await api.delete(`/notices/${id}`);
    return res.data;
  } catch (err) {
    console.error("Failed to delete notice", err);
    throw err;
  }
};

/* =========================
   MARK NOTICE AS READ
========================= */
export const markAsRead = async (id) => {
  try {
    const res = await api.post(`/notices/read/${id}`);
    return res.data;
  } catch (err) {
    console.error("Failed to mark notice as read", err);
    throw err;
  }
};

/* =========================
   GET UNREAD COUNT
========================= */
export const getUnreadCount = async () => {
  try {
    const res = await api.get("/notices/unread-count");
    return res.data; // { unread: number }
  } catch (err) {
    console.error("Failed to get unread count", err);
    throw err;
  }
};
