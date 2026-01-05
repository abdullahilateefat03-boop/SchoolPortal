import { useEffect, useState } from "react";
import { getStudents, updateStudentStatus } from "../../api/userApi";
import "../../Styles/Admin/ManageAdmission.css";

const Admission = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const data = await getStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching students:", err);
      setError("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleStatusChange = async (studentId, status) => {
    try {
      await updateStudentStatus(studentId, status);
      fetchStudents(); // refresh after update
    } catch (err) {
      console.error(err);
      alert("Failed to update student status");
    }
  };

  if (loading) return <p>Loading students...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="admin-page">
      <h2>Manage Admission</h2>
      {students.length === 0 && <p>No students found.</p>}

      {students.map((s) => (
        <div key={s._id} className="card">
          <h3>{s.firstName} {s.middleName} {s.surname}</h3>
          <p><strong>Mode of Entry:</strong> {s.modeOfEntry}</p>
          <p><strong>Mode of Study:</strong> {s.modeOfStudy}</p>
          <p><strong>Email:</strong> {s.email}</p>
          <p><strong>Phone:</strong> {s.phone}</p>
          <p>
            <strong>Passport:</strong>{" "}
            {s.passportUrl ? (
              <a href={s.passportUrl} target="_blank" rel="noreferrer">View</a>
            ) : (
              "Not uploaded"
            )}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            <select
              value={s.admissionStatus || "Pending"}
              onChange={(e) => handleStatusChange(s._id, e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="Accepted">Accepted</option>
              <option value="Rejected">Rejected</option>
            </select>
          </p>
        </div>
      ))}
    </div>
  );
};

export default Admission;
