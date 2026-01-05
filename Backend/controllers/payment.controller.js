const Payment = require("../models/payments.model");
const PaymentConfig = require("../models/paymentconfig.model");
const generateReceipt = require("../utils/receiptpdf");
const sendEmail = require("../utils/email");
const { verifyTransaction } = require("../utils/paystack"); // Axios client
const User = require("../models/users.model");

// ------------------- GENERATE RECEIPT NUMBER -------------------
const generateReceiptNumber = () => {
  return "TA-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
};

// ===============================================================
// STUDENT: INITIATE PAYMENT (PENDING)
// ===============================================================
exports.makePayment = async (req, res) => {
  try {
    const student = req.user;
    const { paymentType, session } = req.body;

    const config = await PaymentConfig.findOne({
      feeType: paymentType,
      isActive: true,
    });

    if (!config) {
      return res
        .status(404)
        .json({ message: "Payment type not available" });
    }

    const reference = "PS_" + Date.now();

    const payment = await Payment.create({
      student: student._id,
      paymentType,
      breakdown: [{ title: paymentType, amount: config.amount }],
      totalAmount: config.amount,
      session,
      level: student.studentDetails.level,
      reference,
      status: "PENDING",
    });

    // Send payment init info to frontend
    res.status(201).json({
      message: "Payment initiated",
      reference,
      amount: config.amount,
      email: student.email,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===============================================================
// STUDENT: VERIFY PAYMENT (Automatic via Paystack)
// ===============================================================
exports.verifyPaystackPayment = async (req, res) => {
  try {
    const { reference } = req.params;

    // Call Paystack verify endpoint
    const result = await verifyTransaction(reference);

    if (!result.status || result.data.status !== "success") {
      return res.status(400).json({ message: "Payment not successful" });
    }

    const payment = await Payment.findOne({ reference }).populate("student");

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    if (payment.status === "SUCCESS") {
      return res.json({ message: "Payment already verified" });
    }

    // Update payment
    payment.status = "SUCCESS";
    payment.paidAt = new Date();
    payment.receiptNumber = generateReceiptNumber();
    await payment.save();

    // Update student status
    const student = payment.student;
    student.studentDetails.hasPaid = true;
    student.studentDetails.paymentStatus = "paid";
    await student.save();

    // Send email
    const emailText = `
Dear ${student.firstName} ${student.surname},

Your payment of ₦${payment.totalAmount} for ${payment.paymentType} was successful.

Receipt Number: ${payment.receiptNumber}
Reference: ${payment.reference}

Thank you,
Tech Academy
    `;
    await sendEmail(student.email, "Payment Successful", emailText);

    res.json({
      message: "Payment verified successfully",
      payment,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Payment verification failed" });
  }
};

// ===============================================================
// ADMIN: GET ALL PAYMENTS (Read-only)
// ===============================================================
exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate(
        "student",
        "firstName middleName surname email phone studentDetails"
      )
      .sort({ createdAt: -1 });

    res.json(payments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===============================================================
// DOWNLOAD RECEIPT (SUCCESS ONLY)
// ===============================================================
exports.downloadReceipt = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id).populate("student");
    if (!payment) return res.status(404).json({ message: "Receipt not found" });

    if (payment.status !== "SUCCESS") {
      return res.status(403).json({ message: "Payment not completed" });
    }

    generateReceipt(res, payment, payment.student);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
