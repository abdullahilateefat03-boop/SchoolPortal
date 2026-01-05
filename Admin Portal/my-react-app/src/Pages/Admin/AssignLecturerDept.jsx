import { useEffect, useState } from "react";
import { getAllLecturers, assignLecturerDepartment } from "../../api/userApi";
import { getAllFaculties } from "../../api/facultyApi";
import { getAllDepartments } from "../../api/departmentApi";
import "../../Styles/Admin/AssignLecturerDept.css";

const AssignLecturerDepartment = () => {
  const [lecturers, setLecturers] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [filteredDepartments, setFilteredDepartments] = useState([]);

  const [lecturerId, setLecturerId] = useState("");
  const [facultyId, setFacultyId] = useState("");
  const [departmentId, setDepartmentId] = useState("");

  const [loading, setLoading] = useState(false);

  // Fetch all lecturers, faculties, departments
  const loadData = async () => {
    try {
      const lecturersRes = await getAllLecturers();
      const facultiesRes = await getAllFaculties();
      const departmentsRes = await getAllDepartments();

      setLecturers(lecturersRes.lecturers || []);
      setFaculties(facultiesRes.faculties || []);
      setDepartments(departmentsRes.departments || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Filter departments based on selected faculty
  useEffect(() => {
    if (!facultyId) {
      setFilteredDepartments([]);
      return;
    }
    const filtered = departments.filter((d) => d.faculty?._id === facultyId);
    setFilteredDepartments(filtered);
  }, [facultyId, departments]);

  // Assign lecturer to faculty + department
  const handleAssign = async (e) => {
    e.preventDefault();
    if (!lecturerId || !facultyId || !departmentId) {
      return alert("All fields are required");
    }

    try {
      setLoading(true);
      await assignLecturerDepartment(lecturerId, facultyId, departmentId);
      alert("Lecturer assigned successfully");
      setLecturerId("");
      setFacultyId("");
      setDepartmentId("");
      setFilteredDepartments([]);
      loadData(); // Refresh the list to show newly assigned lecturer
    } catch (err) {
      alert(err.response?.data?.message || "Assignment failed");
    } finally {
      setLoading(false);
    }
  };

  // Split lecturers: assigned vs unassigned
  const assignedLecturers = lecturers.filter(
    (l) => l.lecturerDetails?.faculty && l.lecturerDetails?.department
  );
  const unassignedLecturers = lecturers.filter(
    (l) => !l.lecturerDetails?.faculty || !l.lecturerDetails?.department
  );

  return (
    <div className="assign-lecturer-container">
      <h2>Assign Lecturer</h2>

      {/* ========== ASSIGNMENT FORM ========== */}
      <form onSubmit={handleAssign} className="assign-form">
        <select value={lecturerId} onChange={(e) => setLecturerId(e.target.value)}>
          <option value="">Select Lecturer</option>
          {unassignedLecturers.map((l) => (
            <option key={l._id} value={l._id}>
              {l.lecturerDetails?.firstName} {l.lecturerDetails?.surname}
            </option>
          ))}
        </select>

        <select value={facultyId} onChange={(e) => setFacultyId(e.target.value)}>
          <option value="">Select Faculty</option>
          {faculties.map((f) => (
            <option key={f._id} value={f._id}>
              {f.name}
            </option>
          ))}
        </select>

        <select
          value={departmentId}
          onChange={(e) => setDepartmentId(e.target.value)}
          disabled={!facultyId}
        >
          <option value="">Select Department</option>
          {filteredDepartments.map((d) => (
            <option key={d._id} value={d._id}>
              {d.name}
            </option>
          ))}
        </select>

        <button disabled={loading}>{loading ? "Assigning..." : "Assign"}</button>
      </form>

      {/* ========== ASSIGNED LECTURERS TABLE ========== */}
      <div className="assigned-lecturers-record">
        <h3>Assigned Lecturers</h3>
        {assignedLecturers.length > 0 ? (
          <table className="assigned-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Faculty</th>
                <th>Department</th>
                <th>Staff ID</th>
              </tr>
            </thead>
            <tbody>
              {assignedLecturers.map((l) => (
                <tr key={l._id}>
                  <td>
                    {l.lecturerDetails?.firstName} {l.lecturerDetails?.surname}
                  </td>
                  <td>{l.email}</td>
                  <td>{l.lecturerDetails?.faculty?.name || "—"}</td>
                  <td>{l.lecturerDetails?.department?.name || "—"}</td>
                  <td>{l.lecturerDetails?.staffId || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No lecturers have been assigned yet.</p>
        )}
      </div>
    </div>
  );
};

export default AssignLecturerDepartment;
