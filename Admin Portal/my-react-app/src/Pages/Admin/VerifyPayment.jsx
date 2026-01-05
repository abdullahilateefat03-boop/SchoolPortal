import { useEffect, useState } from "react";
import { getPayments, getReceiptUrl } from "../../api/paymentApi";
import "../../Styles/Admin/VerifyPayment.css";

const AdminPayments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const data = await getPayments();
      setPayments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch payments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const downloadReceipt = (id) => {
    window.open(getReceiptUrl(id), "_blank");
  };

  if (loading) return <p>Loading payments...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="admin-page">
  <h2>All Payments</h2>
  {payments.length === 0 ? (
    <p>No payments found.</p>
  ) : (
    <div className="table-wrapper">
      <table className="payments-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Payment Type</th>
            <th>Amount</th>
            <th>Date Paid</th>
            <th>Receipt</th>
            <th>Status</th>
          </tr>
        </thead>
       <tbody>
  {payments.map((p) => (
    <tr key={p._id}>
      <td data-label="Student">{p.student.firstName} {p.student.surname}</td>
      <td data-label="Email">{p.student.email}</td>
      <td data-label="Phone">{p.student.phone}</td>
      <td data-label="Payment Type">{p.paymentType}</td>
      <td data-label="Amount">₦{p.totalAmount.toLocaleString()}</td>
      <td data-label="Date Paid">{p.paidAt ? new Date(p.paidAt).toLocaleDateString() : "—"}</td>
      <td data-label="Receipt">
        {p.status === "SUCCESS" ? (
          <button
            className="btn-download"
            onClick={() => downloadReceipt(p._id)}
          >
            Download
          </button>
        ) : "—"}
      </td>
      <td data-label="Status">
        <span className={`status ${p.status.toLowerCase()}`}>
          {p.status}
        </span>
      </td>
    </tr>
  ))}
</tbody>

      </table>
    </div>
  )}
</div>

  );
};

export default AdminPayments;
