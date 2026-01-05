import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUnpublishedResults, publishResults } from "../../api/resultApi";
import "../../Styles/Admin/PreviewResult.css";

const PreviewResult = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        setLoading(true);
        const res = await getUnpublishedResults();
        const found = res.data.results.find((r) => r._id === id);
        setResult(found);
      } catch (err) {
        console.error("Error fetching result:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchResult();
  }, [id]);

  if (loading) return <p>Loading result...</p>;
  if (!result) return <p>Result not found.</p>;

  const handlePublish = async () => {
    try {
      await publishResults([result._id]);
      alert("Result published successfully!");
      navigate("/admin/publish-results");
    } catch (err) {
      console.error("Error publishing result:", err);
      alert("Failed to publish result");
    }
  };

  return (
    <div className="preview-card">
      <h2>
        {result.course.courseCode} — {result.course.courseTitle}
      </h2>

      <p>
        <strong>Session:</strong> {result.session} <br />
        <strong>Level:</strong> {result.level} <br />
        <strong>Semester:</strong> {result.semester}
      </p>

      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>CA</th>
            <th>Exam</th>
            <th>Total</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {result.scores.map((s) => (
            <tr key={s._id}>
              <td>{s.student?.studentDetails?.matricNo || "N/A"}</td>
              <td>{s.ca}</td>
              <td>{s.exam}</td>
              <td>{s.finalScore}</td>
              <td>{s.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="publish-btn" onClick={handlePublish}>
        Publish Result
      </button>
    </div>
  );
};

export default PreviewResult;
