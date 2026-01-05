import React, { useEffect, useState } from "react";
import { getLecturerDashboard, generateStaffId } from "../Api/lecturerApi";
import { FaCheckCircle } from "react-icons/fa";
import { HiClock } from "react-icons/hi";
import "../Styles/Dashboard.css";

const LecturerDashboard = () => {
  const [lecturer, setLecturer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [staffIdLoading, setStaffIdLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await getLecturerDashboard();
        setLecturer(data);
      } catch (err) {
        setMessage(
          err.response?.data?.message || "Failed to load dashboard"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const handleGenerateStaffId = async () => {
    setStaffIdLoading(true);
    try {
      const data = await generateStaffId();
      setLecturer((prev) => ({
        ...prev,
        staffId: data.staffId,
      }));
      setMessage(data.message);
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Error generating Staff ID"
      );
    } finally {
      setStaffIdLoading(false);
    }
  };

  if (loading) {
    return <div className="dashboard-loading">Loading dashboard...</div>;
  }

  if (!lecturer) {
    return <div className="dashboard-error">No lecturer data found</div>;
  }

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Profile Info</h1>

      {message && <p className="dashboard-message">{message}</p>}

      <div className="dashboard-card">
        {/* LEFT SIDE */}
        <div className="dashboard-info">
          {/* APPROVAL ICON */}
          <div className="approval-status">
            {lecturer.isApproved ? (
              <span className="approved">
                <FaCheckCircle /> Approved by Admin
              </span>
            ) : (
              <span className="pending">
                <HiClock /> Pending Admin Approval
              </span>
            )}
          </div>

          <p><strong>Full Name:</strong> {lecturer.fullName}</p>
          <p><strong>Email:</strong> {lecturer.email}</p>
          <p><strong>Phone:</strong> {lecturer.phone || "N/A"}</p>
          <p><strong>Faculty:</strong> {lecturer.faculty || "Not assigned"}</p>
          <p><strong>Department:</strong> {lecturer.department || "Not assigned"}</p>
          <p><strong>Staff ID:</strong> {lecturer.staffId || "Not generated"}</p>
        </div>

        {/* RIGHT SIDE */}
        <div className="dashboard-profile">
          <img
            src={
              lecturer.passport
                ? `http://localhost:5000/${lecturer.passport}`
                : "/placeholder.png"
            }
            alt="Passport"
            className="passport-img"
          />

          {!lecturer.staffId && (
            <button
              className="generate-btn"
              onClick={handleGenerateStaffId}
              disabled={staffIdLoading}
            >
              {staffIdLoading ? "Generating..." : "Generate Staff ID"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LecturerDashboard;
