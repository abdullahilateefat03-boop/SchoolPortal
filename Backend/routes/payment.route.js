const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/payment.controller");

const { verifyToken } = require("../middlewares/auth.middleware");
const { authorizeRoles } = require("../middlewares/role.middleware");
const isApprovedStudent = require("../middlewares/isapproved.middleware");

// ------------------- STUDENT: INITIATE PAYMENT -------------------
router.post(
  "/pay",
  verifyToken,
  authorizeRoles("STUDENT"),
  isApprovedStudent,
  paymentController.makePayment
);

// ------------------- STUDENT: VERIFY PAYMENT (Paystack) -------------------
router.get(
  "/verify/:reference",
  verifyToken,
  authorizeRoles("STUDENT"),
  paymentController.verifyPaystackPayment
);

// ------------------- DOWNLOAD RECEIPT -------------------
router.get(
  "/receipt/:id",
  verifyToken,
  authorizeRoles("STUDENT", "MAIN_ADMIN", "SUB_ADMIN"),
  paymentController.downloadReceipt
);

// ------------------- ADMIN: GET ALL PAYMENTS -------------------
router.get(
  "/all",
  verifyToken,
  authorizeRoles("MAIN_ADMIN", "SUB_ADMIN"),
  paymentController.getPayments
);

module.exports = router;
