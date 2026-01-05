// App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import AdminRoutes from "./Routes/AdminRoute";
import Login from "./Pages/Admin/Login";

function App() {
  return (
    <Routes>
      {/* ================== */}
      {/* ADMIN LOGIN (UNPROTECTED) */}
      {/* ================== */}
      <Route path="/admin/login" element={<Login />} />

      {/* ================== */}
      {/* ADMIN PROTECTED ROUTES */}
      {/* ================== */}
      <Route path="/admin/*" element={<AdminRoutes />} />

      {/* ================== */}
      {/* CATCH-ALL: redirect unknown routes to login */}
      {/* ================== */}
      <Route path="*" element={<Navigate to="/admin/login" />} />
    </Routes>
  );
}

export default App;
