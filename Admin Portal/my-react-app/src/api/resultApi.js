import axios from "./axios"; // Axios with JWT interceptor

// -------------------- LECTURER --------------------

// Upload CSV results
export const uploadResultCSV = (file) => {
  const formData = new FormData();
  formData.append("file", file);

  return axios.post("/results/upload/csv", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// -------------------- ADMIN / SUB-ADMIN --------------------

// Get unpublished results
export const getUnpublishedResults = () =>
  axios.get("/results/unpublished");

// Publish results
export const publishResults = (resultIds) =>
  axios.patch("/results/publish", { resultIds });

// -------------------- STUDENT --------------------

// Get own results
export const getStudentResults = () =>
  axios.get("/results/my-results");
