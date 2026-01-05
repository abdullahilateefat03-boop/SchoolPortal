const Payment = require("../models/payments.model");

// Ensures student has an approved payment before registering for courses
const checkPaymentActive = async (req, res, next) => {
  const studentId = req.user.id;

  try {
    const payment = await Payment.findOne({
      student: studentId,
      status: "Success",
    });

    if (!payment) {
      return res.status(403).json({
        message: "You must complete payment before registering for courses",
      });
    }

    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = checkPaymentActive;
