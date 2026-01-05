import { useState, useEffect } from "react";
import { uploadResultCSV} from "../Api/resultApi";
import { getLecturerCourses} from "../Api/courseApi"
import "../Styles/UploadResult.css";

const UploadResults = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [session, setSession] = useState("");
  const [semester, setSemester] = useState("First");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getLecturerCourses().then(res => setCourses(res.data.courses));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCourse || !session || !semester || !file) {
      setMessage("All fields are required");
      return;
    }
    const formData = new FormData();
    formData.append("courseId", selectedCourse);
    formData.append("session", session);
    formData.append("semester", semester);
    formData.append("file", file);

    try {
      const res = await uploadResultCSV(formData);
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Upload failed");
    }
  };

  return (
    <div className="upload-results-page">
      <h2>Upload Course Results</h2>
      {message && <p className="message">{message}</p>}
      <form onSubmit={handleSubmit}>
        <label>
          Course:
          <select value={selectedCourse} onChange={e => setSelectedCourse(e.target.value)}>
            <option value="">--Select--</option>
            {courses.map(c => <option key={c._id} value={c._id}>{c.courseCode} - {c.courseTitle}</option>)}
          </select>
        </label>
        <label>
          Session:
          <input type="text" value={session} onChange={e => setSession(e.target.value)} placeholder="2025/2026" />
        </label>
        <label>
          Semester:
          <select value={semester} onChange={e => setSemester(e.target.value)}>
            <option value="First">First</option>
            <option value="Second">Second</option>
          </select>
        </label>
        <label>
          CSV File:
          <input type="file" accept=".csv" onChange={e => setFile(e.target.files[0])} />
        </label>
        <button type="submit">Upload</button>
      </form>
    </div>
  );
};

export default UploadResults;
