import { useSession } from "../Session/SessionContext";
import "../Style/Session.css";

const StudentDashboard = () => {
  const { session } = useSession();

  return (
    <div className="student-container">
      <h2>Student Dashboard</h2>
      <p>
        Current Session: <strong>{session?.name}</strong>
      </p>
    </div>
  );
};

export default StudentDashboard;
