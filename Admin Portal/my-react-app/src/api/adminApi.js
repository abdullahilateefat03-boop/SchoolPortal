import api from "./axios";

export const getDashboardStats = async () => {
  try {
    const res = await api.get("/admin/dashboard");
    return res.data;
  } catch (err) {
    console.error(
      "DASHBOARD STATS ERROR",
      err.response?.data?.message || err.message
    );
    throw err;
  }
};

