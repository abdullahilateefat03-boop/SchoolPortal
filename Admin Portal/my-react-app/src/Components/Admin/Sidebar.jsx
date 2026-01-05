import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = ({ isOpen, closeSidebar }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role;

  // ------------------ MAIN ADMIN MENU ------------------
  const MAIN_ADMIN_MENU = [
    { label: "Dashboard", path: "/admin/dashboard" },
    { label: "Assign Courses", path: "/admin/assign-course" }, // Courses page with faculties/departments/sessions
    { label: "Manage Faculties", path: "/admin/faculties" },
    { label: "Manage Departments", path: "/admin/departments" },
    { label: "Assign Lecturer", path: "/admin/assign-lecturer" },
    { label: "Manage Sessions", path: "/admin/sessions" },
    { label: "Manage Admission", path: "/admin/manage-admission" },
    { label: "Manage Lecturers", path: "/admin/manage-lecturers" },
    { label: "Manage Student", path: "/admin/manage-student" },
    { label: "Verify Payments", path: "/admin/verify-payments" },
    { label: "Publish Results", path: "/admin/publish-results" },
    { label: "Create Sub Admin", path: "/admin/create-sub-admin" },
   
  ];

  // ------------------ SUB ADMIN MENU ------------------
  const SUB_ADMIN_MENU = [
    { label: "Dashboard", path: "/admin/dashboard" },
    { label: "Assign Courses", path: "/admin/assign-course" },
    { label: "Manage Faculties", path: "/admin/faculties" },
    { label: "Manage Departments", path: "/admin/departments" },
    { label: "Assign Lecturer", path: "/admin/assign-lecturer" },
    { label: "Manage Sessions", path: "/admin/sessions" },
    { label: "Manage Admission", path: "/admin/manage-admission" },
    { label: "Manage Lecturers", path: "/admin/manage-lecturers" },
    { label: "Manage Student", path: "/admin/manage-student" },
    { label: "Verify Payments", path: "/admin/verify-payments" },
    { label: "Publish Results", path: "/admin/publish-results" },
   
  ];

  
  const menu =
    role === "MAIN_ADMIN"
      ? MAIN_ADMIN_MENU
      : role === "SUB_ADMIN"
      ? SUB_ADMIN_MENU
      : [];

  return (
    <>
      {isOpen && (
        <div className="sidebar-overlay show" onClick={closeSidebar} />
      )}

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <h3 className="sidebar-title">Admin Panel</h3>

        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={closeSidebar}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {item.label}
          </NavLink>
        ))}
      </aside>
    </>
  );
};

export default Sidebar;
