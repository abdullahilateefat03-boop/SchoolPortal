import api from "./axios"; // Axios instance with token interceptor

// =======================
// PAYMENTS API
// =======================

// Admin / Sub-Admin: Get all payments
export const getPayments = async () => {
  const res = await api.get("/payments/all");
  return res.data.payments || res.data; // ensure array exists
};

// Student: Initiate a payment (returns reference, amount, email)
export const makePayment = async (paymentData) => {
  const res = await api.post("/payments/pay", paymentData);
  return res.data;
};

// Student: Verify Paystack payment
export const verifyPayment = async (reference) => {
  const res = await api.get(`/payments/verify/${reference}`);
  return res.data;
};

// Download receipt: frontend can open window to /api/payments/receipt/:id
export const getReceiptUrl = (id) => {
  return `${import.meta.env.VITE_API_URL}/payments/receipt/${id}`;
};

// Optional: get student’s own payments (implement backend route `/payments/my-payments`)
export const getMyPayments = async () => {
  const res = await api.get("/payments/my-payments");
  return res.data.payments || res.data;
};
