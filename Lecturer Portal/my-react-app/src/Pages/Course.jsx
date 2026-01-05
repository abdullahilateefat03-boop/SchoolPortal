import { useEffect, useState } from "react";
import { getLecturerCourses } from "../Api/courseApi";
import "../Styles/Course.css";

const LecturerCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const { data } = await getLecturerCourses();
      setCourses(data.courses || []);
    } catch (err) {
      console.error("Fetch lecturer courses error:", err);
      setError(err.response?.data?.message || "Failed to load courses.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="courses-loading">Loading courses...</p>;
  if (error) return <p className="courses-error">{error}</p>;

  return (
    <div className="courses-container">
      <h1 className="courses-title">My Courses</h1>

      {courses.length === 0 ? (
        <p className="no-courses">No courses assigned yet.</p>
      ) : (
        <div className="courses-table-wrapper">
          <table className="courses-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Title</th>
                <th>Unit</th>
                <th>Level</th>
                <th>Semester</th>
                <th>Status</th>
                <th>Session</th>
                <th>Registration</th>
              </tr>
            </thead>
            <tbody>
              {courses.map(course => (
                <tr key={course._id}>
                  <td>{course.courseCode}</td>
                  <td>{course.courseTitle}</td>
                  <td>{course.unit}</td>
                  <td>{course.level}</td>
                  <td>{course.semester}</td>
                  <td>
                    {course.status === "C" && "Compulsory"}
                    {course.status === "R" && "Required"}
                    {course.status === "E" && "Elective"}
                  </td>
                  <td>{course.session?.name}</td>
                  <td>
                    {course.registrationActive
                      ? "Open"
                      : "Closed"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default LecturerCourses;
