// api/sessionApi.js
import api from "./axios";

/* ===============================
   GET ALL SESSIONS (Admin/Sub-Admin)
   GET /sessions
=============================== */
export const getAllSessions = async () => {
  try {
    const res = await api.get("/session");
    return res.data; // { sessions: [...] }
  } catch (err) {
    console.error("Failed to fetch sessions:", err.message);
    throw err;
  }
};

/* ===============================
   GET USER SESSIONS (Student/Lecturer)
   GET /sessions/user
=============================== */
export const getUserSessions = async () => {
  try {
    const res = await api.get("/session/user");
    return res.data; // { sessions: [...] }
  } catch (err) {
    console.error("Failed to fetch user sessions:", err.message);
    throw err;
  }
};

/* ===============================
   CREATE SESSION
   POST /sessions
=============================== */
export const createSession = async ({ name, startDate, endDate, isActive }) => {
  try {
    const res = await api.post("/session", { name, startDate, endDate, isActive });
    return res.data;
  } catch (err) {
    console.error("Failed to create session:", err.message);
    throw err;
  }
};

/* ===============================
   UPDATE SESSION
   PUT /sessions/:id
=============================== */
export const updateSession = async (id, { name, startDate, endDate, isActive }) => {
  try {
    const res = await api.put(`/session/${id}`, { name, startDate, endDate, isActive });
    return res.data;
  } catch (err) {
    console.error("Failed to update session:", err.message);
    throw err;
  }
};

/* ===============================
   DELETE SESSION
   DELETE /sessions/:id
=============================== */
export const deleteSession = async (id) => {
  try {
    const res = await api.delete(`/session/${id}`);
    return res.data;
  } catch (err) {
    console.error("Failed to delete session:", err.message);
    throw err;
  }
};
