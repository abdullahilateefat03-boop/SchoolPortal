import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Register.css";
import logo from "../assets/logo.png";

const LecturerRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    surname: "",
    middleName: "",
    phone: "",
    email: "",
    highestQualification: "",
    academicTitle: "",
    professionalTitle: "",
    honorific: "",
    yearsOfExperience: "",
  });

  const [passportFile, setPassportFile] = useState(null);
  const [cvFile, setCvFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!passportFile || !cvFile) {
      setError("Passport photograph and CV are required.");
      setLoading(false);
      return;
    }

    const body = new FormData();
    Object.entries(formData).forEach(([key, value]) =>
      body.append(key, value)
    );

    body.append("passport", passportFile);
    body.append("cv", cvFile);

    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/register-lecturer",
        { method: "POST", body }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");

      alert("Lecturer registered successfully. Pending admin approval.");
      navigate("/lecturer/login");
    } catch (err) {
      setError(err.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <img src={logo} alt="Logo" className="register-logo" />
        <h2 className="register-title">Lecturer Registration</h2>

        {error && <p className="register-error">{error}</p>}

        {/* Row 1 */}
        <div className="register-row">
          <select name="honorific" value={formData.honorific} onChange={handleChange} required>
            <option value="">Honorific</option>
            <option value="Mr">Mr</option>
            <option value="Mrs">Mrs</option>
            <option value="Ms">Ms</option>
            <option value="Miss">Miss</option>
          </select>

          <input name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
          <input name="surname" placeholder="Surname" value={formData.surname} onChange={handleChange} required />
        </div>

        {/* Row 2 */}
        <div className="register-row">
          <input name="middleName" placeholder="Middle Name" value={formData.middleName} onChange={handleChange} />
          <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        </div>

        {/* Row 3 – Qualification */}
        <div className="register-row">
          <select
            name="highestQualification"
            value={formData.highestQualification}
            onChange={handleChange}
            required
          >
            <option value="">Highest Qualification</option>
            <option value="OND">OND</option>
            <option value="HND">HND</option>
            <option value="B.Sc">B.Sc</option>
            <option value="B.A">B.A</option>
            <option value="B.Ed">B.Ed</option>
            <option value="B.Eng">B.Eng</option>
            <option value="PGD">PGD</option>
            <option value="M.Sc">M.Sc</option>
            <option value="M.A">M.A</option>
            <option value="M.Ed">M.Ed</option>
            <option value="MBA">MBA</option>
            <option value="M.Eng">M.Eng</option>
            <option value="Ph.D">Ph.D</option>
            <option value="Ed.D">Ed.D</option>
          </select>

          <select
            name="academicTitle"
            value={formData.academicTitle}
            onChange={handleChange}
            required
          >
            <option value="">Academic Title</option>
            <option value="Assistant Lecturer">Assistant Lecturer</option>
            <option value="Lecturer III">Lecturer III</option>
            <option value="Lecturer II">Lecturer II</option>
            <option value="Lecturer I">Lecturer I</option>
            <option value="Senior Lecturer">Senior Lecturer</option>
            <option value="Principal Lecturer">Principal Lecturer</option>
            <option value="Associate Professor">Associate Professor</option>
            <option value="Professor">Professor</option>
          </select>

          <input
            type="number"
            name="yearsOfExperience"
            placeholder="Years of Experience"
            value={formData.yearsOfExperience}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        {/* Row 4 – Professional Title */}
        <div className="register-row">
          <select
            name="professionalTitle"
            value={formData.professionalTitle}
            onChange={handleChange}
          >
            <option value="">Professional Title (Optional)</option>
            <option value="Dr.">Dr.</option>
            <option value="Prof.">Prof.</option>
            <option value="Engr.">Engr.</option>
            <option value="Barr.">Barr.</option>
            <option value="Pharm.">Pharm.</option>
            <option value="Arch.">Arch.</option>
          </select>
        </div>

        {/* Row 5 – Files */}
        <div className="register-row">
          <label className="file-label">
            Upload Passport
            <input type="file" accept="image/*" onChange={(e) => setPassportFile(e.target.files[0])} required />
          </label>

          <label className="file-label">
            Upload CV
            <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setCvFile(e.target.files[0])} required />
          </label>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
};

export default LecturerRegister;
