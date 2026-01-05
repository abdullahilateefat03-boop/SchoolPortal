const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  receiptNumber: {
    type: String,
    unique: true
  },

  paymentType: {
    type: String,
    required: true // e.g TUITION
  },

  breakdown: [
    {
      title: String,
      amount: Number
    }
  ],

  totalAmount: {
    type: Number,
    required: true
  },

  session: {
    type: String,
    required: true
  },

  level: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    enum: ["PENDING", "SUCCESS", "FAILED"],
    default: "PENDING"
  },

  gateway: {
    type: String,
    default: "PAYSTACK"
  },

  reference: {
    type: String,
    required: true,
    unique: true
  },

  paidAt: {
    type: Date
  }

}, { timestamps: true });

module.exports = mongoose.model("Payment", paymentSchema);
