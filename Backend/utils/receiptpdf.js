const PDFDocument = require("pdfkit");

module.exports = function generateReceipt(res, payment, student) {
  const doc = new PDFDocument({ margin: 40 });

  // Set headers for PDF download
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=receipt-${payment.receiptNumber}.pdf`
  );

  doc.pipe(res);

  // ---------------- HEADER ----------------
  doc.fontSize(16).text("TECH ACADEMY", { align: "center", bold: true });
  doc.fontSize(10).text("P.M.B. 1600, Ilorin, Kwara State, Nigeria", { align: "center" });
  doc.text("BURSARY DEPARTMENT", { align: "center" });
  doc.moveDown();

  // ---------------- PAYMENT INFO ----------------
  doc.fontSize(12).text(`Receipt Number: ${payment.receiptNumber}`);
  doc.text(`Payment Date: ${payment.paidAt ? payment.paidAt.toDateString() : "N/A"}`);
  doc.text(`Payment Type: ${payment.paymentType}`);
  doc.moveDown();

  // ---------------- STUDENT INFO ----------------
  doc.fontSize(12).text("STUDENT INFORMATION", { underline: true });
  doc.moveDown(0.5);

  doc.text(`Full Name: ${student.firstName} ${student.surname}`);
  doc.text(`Matric No: ${student.studentDetails?.matricNo || "N/A"}`);
  doc.text(`Level: ${student.studentDetails?.level || "N/A"}`);
  doc.text(`Department: ${student.studentDetails?.department || "N/A"}`);
  doc.text(`Email: ${student.email}`);
  doc.moveDown();

  // ---------------- PAYMENT BREAKDOWN ----------------
  doc.fontSize(12).text("PAYMENT BREAKDOWN", { underline: true });
  doc.moveDown(0.5);

  payment.breakdown.forEach(item => {
    doc.text(`${item.title} - ₦${item.amount.toLocaleString()}`);
  });

  doc.moveDown();
  doc.fontSize(12).text(
    `Total Amount: ₦${payment.totalAmount.toLocaleString()}`,
    { bold: true }
  );

  // ---------------- FOOTER ----------------
  doc.moveDown();
  doc.fontSize(10).text(
    "Thank you for your payment. This receipt is generated automatically.",
    { align: "center" }
  );

  doc.end();
};
