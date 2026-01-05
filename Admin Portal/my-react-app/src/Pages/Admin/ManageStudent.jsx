import { useEffect, useState } from "react";
import {
  getStudents,
  approveDeferment,
  withdrawStudent,
} from "../../api/userApi";
import "../../Styles/Admin/ManageStudent.css"; // Make sure this CSS exists

const ManageAcademicStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStudents = async () => {
    setLoading(true);
    try {
      const data = await getStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load students:", err);
      setError("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const getLatestCgpa = (probation = []) => {
    if (!probation.length) return "N/A";
    return probation[probation.length - 1]?.cgpa ?? "N/A";
  };

  const handleDeferment = async (studentId) => {
    const sessionId = prompt("Enter Session ID:");
    if (!sessionId) return;

    await approveDeferment(studentId, sessionId);
    alert("Deferment approved");
    loadStudents();
  };

  const handleWithdraw = async (studentId) => {
    const reason = prompt("Reason for withdrawal:");
    if (!reason) return;

    await withdrawStudent(studentId, reason);
    alert("Student withdrawn");
    loadStudents();
  };

  if (loading) return <p>Loading students...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="admin-page">
      <h2>Manage Students (Academic)</h2>

      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Matric No</th>
            <th>CGPA</th>
            <th>Status</th>
            <th>Deferment</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="6" className="no-data">
                No students found.
              </td>
            </tr>
          ) : (
            students.map((student) => {
              const sd = student.studentDetails || {};
              const withdrawn = sd.withdrawn?.status;
              const hasDeferment = sd.deferments?.some((d) => d.approved);

              return (
                <tr key={student._id}>
                  <td>{sd.firstName} {sd.surname}</td>
                  <td>{sd.matricNo || "—"}</td>
                  <td>{getLatestCgpa(sd.probation)}</td>
                  <td>{withdrawn ? "Withdrawn" : "Active"}</td>
                  <td>{hasDeferment ? "Approved" : "None"}</td>
                  <td className="actions">
                    {!withdrawn && (
                      <>
                        <button
                          className="defer-btn"
                          onClick={() => handleDeferment(student._id)}
                        >
                          Approve Deferment
                        </button>
                        <button
                          className="withdraw-btn"
                          onClick={() => handleWithdraw(student._id)}
                        >
                          Withdraw
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageAcademicStudents;
