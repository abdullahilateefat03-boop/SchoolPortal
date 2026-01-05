import api from "./axios"

/* ===============================
   ADMIN / SUB-ADMIN
================================ */

/**
 * Create a new course
 */
export const createCourse = async (courseData) => {
  try {
    const response = await api.post("/courses/create", courseData);
    return response.data;
  } catch (error) {
    console.error("CREATE COURSE ERROR:", error.response?.data || error.message);
    throw error;
  }
};
/**
 * Assign lecturer to a course
 */
export const assignLecturer = async (courseId, lecturerId) => {
  const res = await api.post(
    `/courses/assign-lecturer/${courseId}`,
    { lecturerId }
  );
  return res.data;
};

/**
 * Get all approved lecturers
 */
export const getApprovedLecturers = () => {
  return api.get("/courses/lecturers/approved");
};

/**
 * Activate course registration
 */
export const activateCourse = (courseId) => {
  return api.patch(`/courses/activate/${courseId}`);
};

/**
 * Deactivate course registration
 */
export const deactivateCourse = (courseId) => {
  return api.patch(`/courses/deactivate/${courseId}`);
};

/**
 * Set global registration deadline
 */
export const setRegistrationDeadline = (deadline) => {
  return api.patch("/courses/set-global-deadline", {
    deadline,
  });
};

// courseApi.js
export const getAllCourses = async () => {
  const res = await api.get("/courses/all");
  return res.data.courses; // ✅ return ARRAY ONLY
};