import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL ,
});

// Attach token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const getLecturerDashboard = async () => {
  const res = await API.get("/lecturer/dashboard");
  return res.data;
};

export const generateStaffId = async () => {
  const res = await API.post("/lecturer/generate-staff-id");
  return res.data;
};
