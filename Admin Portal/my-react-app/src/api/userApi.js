import api from "./axios"; // Axios instance with interceptor

// =======================
// LECTURERS
// =======================

// Get all lecturers
export const getAllLecturers = async () => {
  const res = await api.get("/admin/lecturers");
  return res.data;
};

export const updateLecturerStatus = async (id, status) => {
  const res = await api.put(
    `/admin/lecturers/${id}/status`,
    { status }
  );
  return res.data;
};

/**
 * Assign lecturer to faculty & department
 * @param {string} lecturerId
 * @param {string} facultyId
 * @param {string} departmentId
 */
export const assignLecturerDepartment = (lecturerId, facultyId, departmentId) => {
  return api.put(`/admin/lecturers/${lecturerId}/assign`, {
    facultyId,
    departmentId,
  });
};

// =======================
// STUDENTS
// =======================

// Fetch all students
export const getStudents = async () => {
  const res = await api.get("/admin/students");
  return res.data.students || [];
};

// Update a student's admission status
export const updateStudentStatus = async (studentId, status) => {
  const res = await api.put(`/admin/students/${studentId}/admission`, { admissionStatus: status });
  return res.data.student;
};


/* Academic controls */
export const approveDeferment = async (studentId, sessionId) => {
  return api.post("/admin/deferment/approve", { studentId, sessionId });
};

export const withdrawStudent = async (studentId, reason) => {
  return api.post("/admin/students/withdraw", { studentId, reason });
};

export const runProbationCheck = async () => {
  return api.post("/admin/students/probation-check");
};