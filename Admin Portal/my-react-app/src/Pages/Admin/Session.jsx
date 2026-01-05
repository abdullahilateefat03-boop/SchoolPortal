import { useState, useEffect } from "react";
import { getAllSessions, createSession, updateSession, deleteSession } from "../../api/sessionApi";
import "../../Styles/Admin/Session.css";

const Session = () => {
  const [sessions, setSessions] = useState([]);
  const [form, setForm] = useState({ name: "", startDate: "", endDate: "", isActive: false });
  const [editingId, setEditingId] = useState(null);

  const loadSessions = async () => {
    const res = await getAllSessions();
    setSessions(Array.isArray(res.sessions) ? res.sessions : []);
  };

  useEffect(() => {
    loadSessions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateSession(editingId, form);
      setEditingId(null);
    } else {
      await createSession(form);
    }
    setForm({ name: "", startDate: "", endDate: "", isActive: false });
    loadSessions();
  };

  const handleEdit = (s) => {
    setForm({
      name: s.name,
      startDate: s.startDate?.slice(0, 16),
      endDate: s.endDate?.slice(0, 16),
      isActive: s.isActive,
    });
    setEditingId(s._id);
  };

  const handleDelete = async (id) => {
    await deleteSession(id);
    loadSessions();
  };

  return (
      <div className="session-page full-page">
      <h2 className="session-title">Manage Sessions</h2>
<form className="session-form" onSubmit={handleSubmit}>
  <input
    className="session-input"
    placeholder="Session Name"
    value={form.name}
    onChange={(e) => setForm({ ...form, name: e.target.value })}
    required
  />

  <div className="session-date-group">
    <label className="session-label">Start Date</label>
    <input
      className="session-input"
      type="datetime-local"
      value={form.startDate}
      onChange={(e) => setForm({ ...form, startDate: e.target.value })}
      required
    />
  </div>

  <div className="session-date-group">
    <label className="session-label">End Date</label>
    <input
      className="session-input"
      type="datetime-local"
      value={form.endDate}
      onChange={(e) => setForm({ ...form, endDate: e.target.value })}
      required
    />
  </div>

  <label className="session-checkbox-label">
    Active:
    <input
      type="checkbox"
      checked={form.isActive}
      onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
    />
  </label>

  <button className="session-submit" type="submit">
    {editingId ? "Update" : "Add"}
  </button>
</form>


      <ul className="session-list">
        {sessions.map((s) => (
          <li key={s._id} className="session-item">
            <span className="session-name">
              {s.name} ({s.isActive ? "Active" : "Inactive"})
            </span>
            <div className="session-actions">
              <button className="session-edit" onClick={() => handleEdit(s)}>
                Edit
              </button>
              <button
                className="session-delete"
                onClick={() => handleDelete(s._id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Session;
