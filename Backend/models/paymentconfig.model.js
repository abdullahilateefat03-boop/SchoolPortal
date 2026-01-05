const mongoose = require("mongoose");

const paymentConfigSchema = new mongoose.Schema({
  feeType: {
    type: String,
    required: true,
    unique: true
  },

  amount: {
    type: Number,
    required: true
  },

  isActive: {
    type: Boolean,
    default: false
  },

  hasDeadline: {
    type: Boolean,
    default: false
  },

  deadline: {
    type: Date
  },

  applicableLevel: {
    type: [Number],
    default: []
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model("PaymentConfig", paymentConfigSchema);
