// src/Api/resultApi.js
import axios from "axios";

// Create axios instance
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // make sure your .env has VITE_API_URL=http://localhost:5000/api
});

// Attach token automatically to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Lecturer: Upload CSV result
export const uploadResultCSV = async (formData) => {
  const res = await API.post("/results/upload/csv", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

// Lecturer: Get results for their courses
export const getLecturerResults = async () => {
  const res = await API.get("/results/lecturer-results");
  return res.data;
};

// Student: Get own results
// export const getStudentResults = async () => {
//   const res = await API.get("/results/my-results");
//   return res.data;
// };
