import { useState } from "react";
import { Outlet } from "react-router-dom";
// ✅ Make sure these paths & casing match EXACTLY
import Sidebar from "../Components/Admin/Sidebar";
import TopHeader from "../Components/Admin/Topheader";
import "../Styles/Admin/AdminLayout.css";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        closeSidebar={toggleSidebar}
      />

      {/* Main Content */}
      <div className={`admin-content ${isSidebarOpen ? "shifted" : ""}`}>
        <TopHeader
          toggleSidebar={toggleSidebar}
          isSidebarOpen={isSidebarOpen}
        />

        {/* Render admin pages */}
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
