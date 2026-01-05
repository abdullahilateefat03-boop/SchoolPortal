import { useEffect, useState } from "react";
import { getAllLecturers, updateLecturerStatus } from "../../api/userApi";
import "../../Styles/Admin/ManageLecturer.css";

const FILE_BASE_URL = "http://localhost:5000";

const ManageLecturers = () => {
  const [lecturers, setLecturers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch lecturers from backend
  const fetchLecturers = async () => {
    try {
      const data = await getAllLecturers();
      setLecturers(data?.lecturers || []);
    } catch (err) {
      console.error("Failed to fetch lecturers", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLecturers();
    // optional auto-refresh every 8s
    const interval = setInterval(fetchLecturers, 8000);
    return () => clearInterval(interval);
  }, []);

  // Approve/Reject lecturer
  const handleStatusChange = async (id, status) => {
    try {
      await updateLecturerStatus(id, status);

      // Optimistically update UI
      setLecturers((prev) =>
        prev.map((lecturer) =>
          lecturer._id === id
            ? {
                ...lecturer,
                lecturerDetails: {
                  ...lecturer.lecturerDetails,
                  portfolioStatus: status,
                },
                isApproved: status === "Accepted",
              }
            : lecturer
        )
      );
    } catch (err) {
      console.error("Failed to update lecturer status", err);
    }
  };

  if (loading) return <p className="loading">Loading lecturers...</p>;

  return (
    <div className="admin-page">
      <h2 className="page-title">Manage Lecturers</h2>

      <div className="lecturer-grid">
        {lecturers.map((l) => {
          const d = l.lecturerDetails || {};
          const isApproved = l.isApproved === true;
          const isRejected = d.portfolioStatus === "Rejected";

          return (
            <div key={l._id} className="card">
              <div className="lecturer-layout">
                {/* LEFT */}
                <div className="lecturer-info">
                  <h3>
                    {d.professionalTitle || ""} {d.surname} {d.firstName}{" "}
                    {d.middleName}
                  </h3>

                  {/* STATUS BADGE */}
                  <span
                    className={`status-badge ${
                      isApproved ? "accepted" : isRejected ? "rejected" : "review"
                    }`}
                  >
                    {isApproved
                      ? "Approved Lecturer"
                      : isRejected
                      ? "Rejected Lecturer"
                      : "Pending Approval"}
                  </span>

                  <p><strong>Email:</strong> {l.email}</p>
                  <p><strong>Phone:</strong> {d.phone || "—"}</p>
                  <p><strong>Qualification:</strong> {d.highestQualification || "—"}</p>
                  <p><strong>Professional Title:</strong> {d.professionalTitle || "—"}</p>
                  <p><strong>Academic Title:</strong> {d.academicTitle || "—"}</p>

                  {d.staffId && (
                    <p className="staff-id">
                      <strong>Staff ID:</strong> {d.staffId}
                    </p>
                  )}

                  <p>
                    <strong>CV:</strong>{" "}
                    {d.cv ? (
                      <a
                        href={`${FILE_BASE_URL}/${d.cv}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View CV
                      </a>
                    ) : (
                      "—"
                    )}
                  </p>

                  {/* ACTION BUTTONS */}
                  {!isApproved && !isRejected && (
                    <div className="actions">
                      <button
                        onClick={() => handleStatusChange(l._id, "Accepted")}
                      >
                        Approve
                      </button>
                      <button
                        className="reject"
                        onClick={() => handleStatusChange(l._id, "Rejected")}
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>

                {/* RIGHT */}
                <div className="lecturer-passport">
                  <img
                    src={
                      d.passport
                        ? `${FILE_BASE_URL}/${d.passport}`
                        : "/placeholder.png"
                    }
                    alt="Passport"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ManageLecturers;
