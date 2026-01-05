import { useEffect, useState } from "react";
import { assignLecturer, getApprovedLecturers } from "../../api/courseApi";
import "./AssignLecturerModal.css";

const AssignLecturerModal = ({ course, onClose, onAssigned }) => {
  const [lecturers, setLecturers] = useState([]);
  const [selected, setSelected] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load approved lecturers on mount
  useEffect(() => {
    const loadLecturers = async () => {
      try {
        const res = await getApprovedLecturers();
        let approved = [];

        if (Array.isArray(res?.lecturers)) approved = res.lecturers;
        else if (Array.isArray(res?.data?.lecturers)) approved = res.data.lecturers;

        setLecturers(approved);
      } catch (err) {
        console.error("Failed to load lecturers", err);
        setError("Unable to load lecturers");
      } finally {
        setLoading(false);
      }
    };
    loadLecturers();
  }, []);

  const submit = async () => {
    if (!selected) return alert("Please select a lecturer");

    try {
      await assignLecturer(course._id, selected);
      alert("Lecturer assigned successfully!");

      // Refresh courses in parent
      if (onAssigned) onAssigned();

      onClose();
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.message || "Failed to assign lecturer");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Assign Lecturer</h3>

        {loading ? (
          <p className="modal-loading">Loading lecturers...</p>
        ) : error ? (
          <p className="modal-error">{error}</p>
        ) : (
          <select value={selected} onChange={(e) => setSelected(e.target.value)}>
            <option value="">Select Lecturer</option>
            {lecturers.length === 0 ? (
              <option disabled>No approved lecturers available</option>
            ) : (
              lecturers.map((lecturer) => (
                <option key={lecturer._id} value={lecturer._id}>
                  {`${lecturer.professionalTitle || ""} ${
                    lecturer.honorific && !lecturer.professionalTitle ? lecturer.honorific : ""
                  } ${lecturer.firstName} ${lecturer.surname}`.trim()}
                </option>
              ))
            )}
          </select>
        )}

        <div className="modal-actions">
          <button onClick={submit} disabled={!selected || loading}>
            Assign
          </button>
          <button className="cancel" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssignLecturerModal;
