import { useEffect, useState } from "react";
import { getLecturerStudents } from "../Api/courseApi";
import "../Styles/Student.css";

const LecturerStudents = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLecturerStudents()
      .then(res => {
        setCourses(res.data.courses || []);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="loading-text">Loading students...</p>;

  if (courses.length === 0)
    return <p className="loading-text">No courses assigned.</p>;

  return (
    <div className="lecturer-students">
      <h2>My Course Students</h2>

      {courses.map(course => (
        <div key={course._id} className="course-card">
          <h3>
            {course.courseCode} — {course.courseTitle}
          </h3>

          {/* 🔥 FORCE TABLE TO SHOW */}
          <table className="students-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Matric No</th>
                <th>Department</th>
              </tr>
            </thead>

            <tbody>
              {(course.students || []).length === 0 ? (
                <tr>
                  <td colSpan="4" className="no-students-cell">
                    No students registered
                  </td>
                </tr>
              ) : (
                course.students.map((s, i) => (
                  <tr key={s._id}>
                    <td>{i + 1}</td>
                    <td>{s.surname} {s.firstName} {s.middleName}</td>
                    <td>{s.studentDetails?.matricNumber || "—"}</td>
                    <td>{s.department}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
};

export default LecturerStudents;
