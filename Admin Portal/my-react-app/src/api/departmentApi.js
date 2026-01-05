// api/departmentApi.js
import api from "./axios";

/* ===============================
   GET ALL DEPARTMENTS (Admin/Sub-Admin)
   GET /department
=============================== */
export const getAllDepartments = async () => {
  try {
    const res = await api.get("/department");
    return res.data; // { departments: [...] }
  } catch (err) {
    console.error("Failed to fetch departments:", err.message);
    throw err;
  }
};

/* ===============================
   CREATE DEPARTMENT
   POST /department
=============================== */
export const createDepartment = async ({ name, facultyId, maxLevel }) => {
  try {
    const res = await api.post("/department", { name, facultyId, maxLevel });
    return res.data;
  } catch (err) {
    console.error("Failed to create department:", err.message);
    throw err;
  }
};

/* ===============================
   UPDATE DEPARTMENT
   PUT /department/:id
=============================== */
export const updateDepartment = async (id, { name, maxLevel }) => {
  try {
    const res = await api.put(`/department/${id}`, { name, maxLevel });
    return res.data;
  } catch (err) {
    console.error("Failed to update department:", err.message);
    throw err;
  }
};

/* ===============================
   DELETE DEPARTMENT
   DELETE /department/:id
=============================== */
export const deleteDepartment = async (id) => {
  try {
    const res = await api.delete(`/department/${id}`);
    return res.data;
  } catch (err) {
    console.error("Failed to delete department:", err.message);
    throw err;
  }
};
