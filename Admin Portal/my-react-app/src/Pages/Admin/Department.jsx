import { useState, useEffect } from "react";
import {
  getAllDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from "../../api/departmentApi";
import { getAllFaculties } from "../../api/facultyApi";
import "../../Styles/Admin/Department.css"

const Department = () => {
  const [departments, setDepartments] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [form, setForm] = useState({ name: "", facultyId: "", maxLevel: 400 });
  const [editingId, setEditingId] = useState(null);

  
  const loadData = async () => {
    const facultyRes = await getAllFaculties();
    const departmentRes = await getAllDepartments();

    setFaculties(facultyRes.faculties || []);     // extract array
    setDepartments(departmentRes.departments || []); // extract array
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateDepartment(editingId, form);
      setEditingId(null);
    } else {
      await createDepartment(form);
    }
    setForm({ name: "", facultyId: "", maxLevel: 400 });
    loadData();
  };

  const handleEdit = (dep) => {
    setForm({
      name: dep.name,
      facultyId: dep.faculty._id,
      maxLevel: dep.maxLevel,
    });
    setEditingId(dep._id);
  };

  const handleDelete = async (id) => {
    await deleteDepartment(id);
    loadData();
  };

  return (
   <>
   <div className="department-page full-page">
  <h2 className="department-title">Manage Departments</h2>

  <form onSubmit={handleSubmit} className="department-form">
    <input
      className="department-input"
      placeholder="Department Name"
      value={form.name}
      onChange={(e) => setForm({ ...form, name: e.target.value })}
      required
    />
    <select
      className="department-select"
      value={form.facultyId}
      onChange={(e) => setForm({ ...form, facultyId: e.target.value })}
      required
    >
      <option value="">Select Faculty</option>
      {faculties.map((f) => (
        <option key={f._id} value={f._id}>
          {f.name}
        </option>
      ))}
    </select>
    <input
      className="department-input"
      type="number"
      placeholder="Max Level"
      value={form.maxLevel}
      onChange={(e) => setForm({ ...form, maxLevel: e.target.value })}
    />
    <button className="department-submit" type="submit">
      {editingId ? "Update" : "Add"}
    </button>
  </form>

  <ul className="department-list">
    {departments.map((d) => (
      <li key={d._id} className="department-item">
        <span className="department-name">
          {d.name} ({d.faculty.name})
        </span>
        <div className="department-actions">
          <button
            className="department-edit"
            onClick={() => handleEdit(d)}
          >
            Edit
          </button>
          <button
            className="department-delete"
            onClick={() => handleDelete(d._id)}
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

export default Department;
