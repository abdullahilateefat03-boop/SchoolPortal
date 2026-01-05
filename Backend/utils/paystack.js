const axios = require("axios");

const paystackApi = axios.create({
  baseURL: "https://api.paystack.co",
  headers: {
    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
    "Content-Type": "application/json",
  },
});

// Verify a transaction
const verifyTransaction = async (reference) => {
  const res = await paystackApi.get(`/transaction/verify/${reference}`);
  return res.data;
};

// Initiate a transaction (optional)
const initiateTransaction = async (data) => {
  const res = await paystackApi.post("/transaction/initialize", data);
  return res.data;
};

module.exports = { verifyTransaction, initiateTransaction };
