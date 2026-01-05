// AdminRoutes.jsx
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../Routes/ProtectedRoute";
import AdminLayout from "../Layout/AdminLayout";

// Pages
import AdminDashboard from "../Pages/Admin/Dashboard";
import Courses from "../Pages/Admin/Courses";
import ManageLecturers from "../Pages/Admin/ManageLecturer";
import ManageAcademicStudents from "../Pages/Admin/ManageStudent";
import AdminPayments from "../Pages/Admin/VerifyPayment";
import PublishResults from "../Pages/Admin/PublishResult";
import PreviewResult from "../Pages/Admin/PreviewResult";
import CreateSubAdmin from "../Pages/Admin/CreateSubAdmin";
import Admission from "../Pages/Admin/ManageAdmission";

// NEW PAGES
import Faculty from "../Pages/Admin/Faculty";
import Department from "../Pages/Admin/Department";
import Session from "../Pages/Admin/Session";
import AssignLecturerDepartment from "../Pages/Admin/AssignLecturerDept";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route
        element={<ProtectedRoute allowedRoles={["MAIN_ADMIN", "SUB_ADMIN"]} />}
      >
       <Route element={<AdminLayout />}>
  <Route index element={<AdminDashboard />} />
  <Route path="dashboard" element={<AdminDashboard />} />
  <Route path="assign-course" element={<Courses />} />
  <Route path="manage-lecturers" element={<ManageLecturers />} />
  <Route path="manage-admission" element={<Admission />} />
  <Route path="manage-student" element={<ManageAcademicStudents />} />
  <Route path="verify-payments" element={<AdminPayments />} />
  <Route path="publish-results" element={<PublishResults />} />
  <Route path="results/preview/:id" element={<PreviewResult />} />

  ✅ <Route path="assign-lecturer" element={<AssignLecturerDepartment />} />

  <Route path="faculties" element={<Faculty />} />
  <Route path="departments" element={<Department />} />
  <Route path="sessions" element={<Session />} />
  <Route path="create-sub-admin" element={<CreateSubAdmin />} />
</Route>
        </Route>
     
    </Routes>
  );
};

export default AdminRoutes;
