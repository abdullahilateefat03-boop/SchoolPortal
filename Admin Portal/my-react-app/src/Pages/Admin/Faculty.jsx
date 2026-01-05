import { useState, useEffect } from "react";
import {
  getAllFaculties,
  createFaculty,
  updateFaculty,
  deleteFaculty,
} from "../../api/facultyApi";
import "../../Styles/Admin/Faculty.css"

const Faculty = () => {
  const [faculties, setFaculties] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  const loadFaculties = async () => {
    const res = await getAllFaculties();
    setFaculties(Array.isArray(res.faculties) ? res.faculties : []);
  };

  useEffect(() => {
    loadFaculties();
  }, []);

  const handleSubmit = async (e) => {
  e.preventDefault();

  // Grab the faculty name from form input
  const facultyName = e.target.facultyName.value.trim(); // assuming <input name="facultyName" />

  if (!facultyName) {
    alert("Please enter a faculty name");
    return;
  }

  try {
    const res = await createFaculty(facultyName);
    console.log("Faculty created:", res.data);
    // optionally reset the form
    e.target.reset();
  } catch (err) {
    console.error("Failed to create faculty:", err.response?.data || err.message);
  }
};

  const handleEdit = (faculty) => {
    setName(faculty.name);
    setEditingId(faculty._id);
  };

  const handleDelete = async (id) => {
    await deleteFaculty(id);
    loadFaculties();
  };

  return (
    <>
    <div className="faculty-page full-page">
  <h2 className="faculty-title">Manage Faculties</h2>

  <form onSubmit={handleSubmit} className="faculty-form">
    <input
      className="faculty-input"
      placeholder="Faculty Name"
      name="facultyName"
      onChange={(e) => setName(e.target.value)}
      required
    />
    <button className="faculty-submit" type="submit">
      {editingId ? "Update" : "Add"}
    </button>
  </form>

  <ul className="faculty-list">
    {faculties.map((f) => (
      <li key={f._id} className="faculty-item">
        <span className="faculty-name">{f.name}</span>
        <div className="faculty-actions">
          <button
            className="faculty-edit"
            onClick={() => handleEdit(f)}
          >
            Edit
          </button>
          <button
            className="faculty-delete"
            onClick={() => handleDelete(f._id)}
          >
            Delete
          </button>
        </div>
      </li>
    ))}
  </ul>
</div>

    </>
  );
};

export default Faculty;
