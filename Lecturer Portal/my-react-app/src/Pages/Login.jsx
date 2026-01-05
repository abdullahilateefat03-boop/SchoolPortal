import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../Api/axios"; 
import "../Styles/Login.css";

const LecturerLogin = () => {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data } = await api.post("/auth/login", { identifier, password });

      localStorage.setItem("token", data.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          role: data.role,
          userId: data.userId,
          firstName: data.firstName,
          surname: data.surname,
        })
      );

      // Navigate to dashboard
      navigate("/lecturer/dashboard");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Lecturer Login</h2>
        {error && <p className="login-error">{error}</p>}

        <input
          type="text"
          placeholder="Email or Staff ID"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p>
          Don't have an account? <Link to="/lecturer/register">Register here</Link>
        </p>
      </form>
    </div>
  );
};

export default LecturerLogin;
