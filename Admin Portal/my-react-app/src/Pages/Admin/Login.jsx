import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../Styles/Admin/Login.css";
import logo from "../../assets/logo.png";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // ⬅️ stops refresh
    setError("");
    setLoading(true);
     

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });

      const data = await res.json();

       console.log("LOGIN RESPONSE:", data);
      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      // ✅ STORE AUTH DATA
      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem(
        "user",
        JSON.stringify({
          userId: data.userId,
          role: data.role,
          firstName: data.firstName,
          surname: data.surname,
        })
      );

      
setTimeout(() => {
  console.log("NAVIGATING NOW");
  navigate("/admin/dashboard");
}, 500);
    } catch (err) {
      console.error("LOGIN ERROR:", err);
      setError(err.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form">
        <img src={logo} alt="School Portal Logo" className="login-logo" />
        <h2>Tech Academy Portal</h2>
        <p className="login-subtitle">
          Please sign in to your admin account below.
        </p>

        {error && <p className="login-error">{error}</p>}

        <input
          type="text"
          placeholder="Admin Email"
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

        <button type="button" onClick={handleSubmit}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
