import { useEffect, useState } from "react";
import {
  getAllCourses,
  createCourse,
  activateCourse,
  deactivateCourse,
  setRegistrationDeadline,
} from "../../api/courseApi";
import { getAllFaculties } from "../../api/facultyApi";
import { getAllDepartments } from "../../api/departmentApi";
import { getAllSessions } from "../../api/sessionApi";
import AssignLecturerModal from "../../Components/Admin/AssignLecturerModal";
import "../../Styles/Admin/Course.css";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [deadline, setDeadline] = useState("");
  const [timeLeft, setTimeLeft] = useState("");
  const [status, setStatus] = useState("C");
  const [form, setForm] = useState({
    courseCode: "",
    courseTitle: "",
    unit: "",
    level: "",
    semester: "",
    facultyId: "",
    departmentId: "",
    sessionId: "",
  });

  /* ------------------- Load Courses ------------------- */
  const loadCourses = async () => {
    try {
      const allCourses = await getAllCourses(); // should already return an array
      setCourses(Array.isArray(allCourses) ? allCourses : []);

      if (allCourses?.length && allCourses[0].registrationDeadline) {
        setDeadline(allCourses[0].registrationDeadline);
      }
    } catch (err) {
      console.error("Failed to load courses:", err.message);
      setCourses([]);
    }
  };

  /* ------------------- Load Faculties, Departments, Sessions ------------------- */
  const loadMeta = async () => {
    try {
      const facultyRes = await getAllFaculties();
      const deptRes = await getAllDepartments();
      const sessionRes = await getAllSessions();
      setFaculties(facultyRes.faculties || []);
      setDepartments(deptRes.departments || []);
      setSessions(sessionRes.sessions || []);
    } catch (err) {
      console.error("Failed to load meta:", err.message);
    }
  };

  useEffect(() => {
    loadCourses();
    loadMeta();
  }, []);

  /* ------------------- Countdown Timer ------------------- */
  useEffect(() => {
    if (!deadline) return;
    const interval = setInterval(() => {
      const diff = new Date(deadline).getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft("Registration closed");
        clearInterval(interval);
        loadCourses();
      } else {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);
        setTimeLeft(`${d}d ${h}h ${m}m ${s}s`);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [deadline]);

  /* ------------------- Create Course ------------------- */
  const handleCreateCourse = async (e) => {
    e.preventDefault();
    const courseData = {
      courseCode: form.courseCode,
      courseTitle: form.courseTitle,
      unit: Number(form.unit),
      level: Number(form.level),
      semester: form.semester,
      status,
      faculty: form.facultyId,
      department: form.departmentId,
      session: form.sessionId,
    };
    try {
      const res = await createCourse(courseData);
      const newCourse = res.course || res.data;
      if (newCourse) setCourses((prev) => [...prev, newCourse]);
      setForm({
        courseCode: "",
        courseTitle: "",
        unit: "",
        level: "",
        semester: "",
        facultyId: "",
        departmentId: "",
        sessionId: "",
      });
      setStatus("C");
    } catch (err) {
      console.error("Failed to create course:", err.response?.data || err.message);
    }
  };

  /* ------------------- Set Registration Deadline ------------------- */
  const handleSetDeadline = async () => {
    if (!deadline) return alert("Please select a registration deadline");
    try {
      await setRegistrationDeadline(deadline);
      alert("Registration deadline set successfully!");
      loadCourses();
    } catch (err) {
      console.error(err.message || "Failed to set deadline");
    }
  };

  /* ------------------- Activate / Deactivate ------------------- */
  const handleActivateCourse = async (courseId) => {
    try {
      await activateCourse(courseId);
      setCourses((prev) =>
        prev.map((c) => (c._id === courseId ? { ...c, registrationActive: true } : c))
      );
    } catch (err) {
      console.error("Failed to activate:", err.message);
    }
  };

  const handleDeactivateCourse = async (courseId) => {
    try {
      await deactivateCourse(courseId);
      setCourses((prev) =>
        prev.map((c) => (c._id === courseId ? { ...c, registrationActive: false } : c))
      );
    } catch (err) {
      console.error("Failed to deactivate:", err.message);
    }
  };

  /* ------------------- Format Lecturer Name ------------------- */
 const formatLecturerName = (lecturer) => {
  if (!lecturer || !lecturer.lecturerDetails) return "Not assigned";

  const { firstName, surname, professionalTitle, honorific } =
    lecturer.lecturerDetails;

  const title = professionalTitle || honorific || "";

  return `${title} ${firstName} ${surname}`.trim();
};
  return (
    <div className="admin-courses">
      <h2>Course Management</h2>

      {/* ---------- DEADLINE ---------- */}
      <div className="deadline-section">
        <h3>Set Registration Deadline</h3>
        <div className="deadline-input-group">
          <input
            type="datetime-local"
            value={deadline ? new Date(deadline).toISOString().slice(0, 16) : ""}
            onChange={(e) => setDeadline(e.target.value)}
          />
          <button onClick={handleSetDeadline}>Set Deadline</button>
        </div>
        {timeLeft && <p className="deadline-countdown">Time left: {timeLeft}</p>}
      </div>

      {/* ---------- CREATE COURSE ---------- */}
      <form className="create-course-form" onSubmit={handleCreateCourse}>
        <input
          placeholder="Course Code"
          value={form.courseCode}
          onChange={(e) => setForm({ ...form, courseCode: e.target.value })}
          required
        />
        <input
          placeholder="Course Title"
          value={form.courseTitle}
          onChange={(e) => setForm({ ...form, courseTitle: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Unit"
          value={form.unit}
          onChange={(e) => setForm({ ...form, unit: e.target.value })}
          required
        />
        <select
          value={form.level}
          onChange={(e) => setForm({ ...form, level: e.target.value })}
          required
        >
          <option value="">Level</option>
          {[100, 200, 300, 400, 500, 600].map((lvl) => (
            <option key={lvl} value={lvl}>{lvl}</option>
          ))}
        </select>
        <select
          value={form.semester}
          onChange={(e) => setForm({ ...form, semester: e.target.value })}
          required
        >
          <option value="">Semester</option>
          <option value="First">First</option>
          <option value="Second">Second</option>
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="C">C</option>
          <option value="R">R</option>
          <option value="E">E</option>
        </select>

        <select
          value={form.facultyId}
          onChange={(e) => setForm({ ...form, facultyId: e.target.value, departmentId: "" })}
          required
        >
          <option value="">Select Faculty</option>
          {faculties.map((f) => (
            <option key={f._id} value={f._id}>{f.name}</option>
          ))}
        </select>
        <select
          value={form.departmentId}
          onChange={(e) => setForm({ ...form, departmentId: e.target.value })}
          required
        >
          <option value="">Select Department</option>
          {departments
            .filter((d) => d.faculty?._id === form.facultyId)
            .map((d) => (
              <option key={d._id} value={d._id}>{d.name}</option>
            ))}
        </select>
        <select
          value={form.sessionId}
          onChange={(e) => setForm({ ...form, sessionId: e.target.value })}
          required
        >
          <option value="">Select Session</option>
          {sessions.map((s) => (
            <option key={s._id} value={s._id}>{s.name}</option>
          ))}
        </select>
        <button type="submit">Create Course</button>
      </form>

      {/* ---------- COURSE TABLE ---------- */}
      <table className="course-table">
        <thead>
          <tr>
            <th>Select</th>
            <th>Code</th>
            <th>Title</th>
            <th>Unit</th>
            <th>Level</th>
            <th>Semester</th>
            <th>Status</th>
            <th>Registration</th>
            <th>Lecturer</th> 
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course._id}>
              <td>
                <input
                  type="checkbox"
                  checked={selectedCourses.includes(course._id)}
                  onChange={(e) => {
                    if (e.target.checked) setSelectedCourses([...selectedCourses, course._id]);
                    else setSelectedCourses(selectedCourses.filter((id) => id !== course._id));
                  }}
                />
              </td>
              <td>{course.courseCode}</td>
              <td>{course.courseTitle}</td>
              <td>{course.unit}</td>
              <td>{course.level}</td>
              <td>{course.semester}</td>
              <td>
                <span className={`status-badge ${course.status}`}>{course.status}</span>
              </td>
              <td>{course.registrationActive ? "Active" : "Inactive"}</td>
              <td>{formatLecturerName(course.lecturer)}</td>

              <td className="action-buttons">
                {course.registrationActive ? (
                  <button className="deactivate-btn" onClick={() => handleDeactivateCourse(course._id)}>Deactivate</button>
                ) : (
                  <button className="activate-btn" onClick={() => handleActivateCourse(course._id)}>Activate</button>
                )}
                <button className="assign-btn" onClick={() => setSelectedCourse(course)}>Assign</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ---------- ASSIGN LECTURER MODAL ---------- */}
      {selectedCourse && (
        <AssignLecturerModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          onAssigned={loadCourses} // refresh after assigning
        />
      )}
    </div>
  );
};

export default Courses;
