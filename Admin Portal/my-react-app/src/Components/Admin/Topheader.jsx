import { Bell, LogOut, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Topheader.css";

const TopHeader = ({ toggleSidebar, isSidebarOpen }) => {

    const role = localStorage.getItem("role");

    const navigate = useNavigate();

  const handleLogout = () => {
    // Remove admin authentication
    localStorage.removeItem("auth");

    // Redirect to admin login
    navigate("/admin/login");
  };

  return (
    <>
    
    
     <header className="top-header">
      {/* LEFT */}
      <button
        className="hamburger-btn"
        onClick={toggleSidebar}
        aria-label="Toggle sidebar"
      >
        {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <h1 className="header-title">Admin Dashboard</h1>

      {/* RIGHT */}
      <div className="header-actions">
        <button className="icon-btn">
          <Bell size={20} />
        </button>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  
    </>
  );
};

export default TopHeader;
