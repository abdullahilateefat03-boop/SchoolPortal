import { useState } from "react";
import api from "../../api/axios";
import "../../Styles/Admin/CreateSubAdmin.css";

const CreateSubAdmin = () => {
  const user = JSON.parse(sessionStorage.getItem("user"));
  const role = user?.role;

  // 🔒 HARD BLOCK (UI)
  if (role !== "MAIN_ADMIN") {
    return <h2 className="access-denied">Access Denied</h2>;
  }

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [surname, setSurname] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/admin/create-sub-admin", {
        email,
        password,
        firstName,
        surname,
      });

      alert("Sub-admin created successfully");

      setEmail("");
      setPassword("");
      setFirstName("");
      setSurname("");
    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to create sub-admin"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-subadmin-container">
      <h2 className="title">Create Sub Admin</h2>

      <form className="create-subadmin-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Surname"
          value={surname}
          onChange={(e) => setSurname(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
          {loading ? "Creating..." : "Create Sub Admin"}
        </button>
      </form>
    </div>
  );
};

export default CreateSubAdmin;
