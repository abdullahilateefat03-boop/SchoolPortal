// api/facultyApi.js
import api from "./axios";

/* ===============================
   GET ALL FACULTIES
   GET /faculty/all
=============================== */
export const getAllFaculties = async () => {
  try {
    const res = await api.get("/faculty/all");
    return res.data; // { faculties: [...] }
  } catch (err) {
    console.error("Failed to fetch faculties:", err.message);
    throw err;
  }
};

/* ===============================
   CREATE FACULTY
   POST /faculty/create
=============================== */
export const createFaculty = async (facultyName) => {
  try {
    const response = await api.post("/api/faculty/create", { name: facultyName });
    return response.data;  // <--- return the data here
  } catch (error) {
    console.error("CREATE FACULTY ERROR:", error.response?.data || error.message);
    throw error; // allow caller to handle the error
  }
};
/* ===============================
   UPDATE FACULTY
   PUT /faculty/:id
=============================== */
export const updateFaculty = async (id, name) => {
  try {
    const res = await api.put(`/faculty/${id}`, { name });
    return res.data;
  } catch (err) {
    console.error("Failed to update faculty:", err.message);
    throw err;
  }
};

/* ===============================
   DELETE FACULTY
   DELETE /faculty/:id
=============================== */
export const deleteFaculty = async (id) => {
  try {
    const res = await api.delete(`/faculty/${id}`);
    return res.data;
  } catch (err) {
    console.error("Failed to delete faculty:", err.message);
    throw err;
  }
};
