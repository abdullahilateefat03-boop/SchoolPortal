import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Layout from "../Layout/LecturerLayout";
import Dashboard from "../Pages/Dashboard";
import LecturerCourses from "../Pages/Course";
import LecturerStudents from "../Pages/Student";
import UploadResults from "../Pages/Result";
import LecturerResults from "../Pages/ViewResult";
import Notifications from "../Pages/Notification";

const LecturerRoutes = () => {
  return (
    <Routes>
      <Route element={<ProtectedRoute allowedRoles={["LECTURER"]} />}>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="courses" element={<LecturerCourses />} />
          <Route path="students" element={<LecturerStudents />} />
          <Route path="upload-result" element={<UploadResults />} />
          <Route path="results" element={<LecturerResults />} />
           <Route path="notifications" element={<Notifications />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default LecturerRoutes;
