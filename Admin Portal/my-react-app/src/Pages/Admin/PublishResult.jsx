import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUnpublishedResults } from "../../api/resultApi";
import "../../Styles/Admin/PublishResult.css";

const PublishResults = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        const res = await getUnpublishedResults();
        setResults(res.data.results || []);
      } catch (err) {
        console.error("Error fetching results:", err);
        setError("Failed to fetch unpublished results");
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, []);

  if (loading) return <p>Loading unpublished results...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="card">
      <h2>Unpublished Results</h2>

      {results.length === 0 ? (
        <p>No unpublished results.</p>
      ) : (
        results.map((r) => (
          <div key={r._id} className="result-item">
            <div>
              <strong>{r.course.courseCode}</strong> — {r.course.courseTitle}
              <br />
              <small>
                {r.session} | {r.level} | {r.semester}
              </small>
            </div>
            <button
              className="preview-btn"
              onClick={() => navigate(`/admin/results/preview/${r._id}`)}
            >
              Preview
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default PublishResults;
