import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  ClipboardList,
  Bell,
  X,
} from "lucide-react";
import "./Sidebar.css"; // ✅ FIXED PATH

const Sidebar = ({ isOpen, closeSidebar }) => {
  return (
    <>
      {/* ===== OVERLAY (mobile) ===== */}
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      <aside className={`lecturer-sidebar ${isOpen ? "open" : ""}`}>
        {/* ===== HEADER ===== */}
        <div className="sidebar-header">
          <h2>Lecturer Panel</h2>

          {/* Close button (mobile) */}
          <button
            className="close-btn"
            onClick={closeSidebar}
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        {/* ===== MENU ===== */}
        <nav className="sidebar-menu">
          <NavLink
            to="/lecturer/dashboard"
            end // ✅ IMPORTANT FIX
            onClick={closeSidebar}
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/lecturer/courses"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
          >
            <BookOpen size={20} />
            <span>My Courses</span>
          </NavLink>

          <NavLink
            to="/lecturer/students"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
          >
            <Users size={20} />
            <span>Students</span>
          </NavLink>

          <NavLink
            to="/lecturer/results"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
          >
            <ClipboardList size={20} />
            <span>Results</span>
          </NavLink>

             <NavLink
            to="/lecturer/upload-result"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
          >
            <ClipboardList size={20} />
            <span>Upload Result</span>
          </NavLink>

          <NavLink
            to="/lecturer/notifications"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
          >
            <Bell size={20} />
            <span>Notifications</span>
          </NavLink>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
