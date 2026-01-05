import api from "./axios";

// GET COURSES ASSIGNED TO LECTURER
export const getLecturerCourses = () => {
  return api.get("/courses/lecturer-courses");
};

export const getLecturerStudents = () => {
  return api.get("/courses/lecturer/students");
};
