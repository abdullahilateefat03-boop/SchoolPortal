import { Routes, Route, Navigate } from "react-router-dom";
import LecturerRoutes from "./Routes/LecturerRoute";
import LecturerLogin from "./Pages/Login";
import LecturerRegister from "./Pages/Register";

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/lecturer/login" element={<LecturerLogin />} />
      <Route path="/lecturer/register" element={<LecturerRegister />} />

      {/* Protected Lecturer */}
      <Route path="/lecturer/*" element={<LecturerRoutes />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/lecturer/login" replace />} />
    </Routes>
  );
}

export default App;
