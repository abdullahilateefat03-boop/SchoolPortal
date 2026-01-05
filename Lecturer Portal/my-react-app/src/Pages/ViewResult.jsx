import { useState, useEffect } from "react";
import { getLecturerResults } from "../Api/resultApi";
import "../Styles/Result.css";

const LecturerResults = () => {
  const [results, setResults] = useState([]);

  useEffect(() => {
    getLecturerResults().then(res => setResults(res.results));
  }, []);

  return (
    <div className="results-page">
      <h2>My Course Results</h2>
      {results.map(r => (
        <div key={r._id} className="course-card">
          <h3>{r.course.courseCode} — {r.course.courseTitle}</h3>
          <table className="results-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Student</th>
                <th>Matric</th>
                <th>CA</th>
                <th>Exam</th>
                <th>Final</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {r.scores.map((s, i) => (
                <tr key={s.student._id}>
                  <td>{i+1}</td>
                  <td>{s.student.surname} {s.student.firstName}</td>
                  <td>{s.student.studentDetails?.matricNumber || '—'}</td>
                  <td>{s.ca}</td>
                  <td>{s.exam}</td>
                  <td>{s.finalScore}</td>
                  <td>{s.grade}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
};

export default LecturerResults;
