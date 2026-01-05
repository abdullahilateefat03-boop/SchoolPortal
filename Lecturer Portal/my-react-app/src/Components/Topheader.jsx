import { Bell, LogOut, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import axios from "axios";
import "./Topheader.css";

const TopHeader = ({ toggleSidebar, isSidebarOpen }) => {
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  /* ===============================
     🔔 SOCKET: LECTURER NOTIFICATIONS
  ================================ */
  useEffect(() => {
    // 🔑 Read localStorage INSIDE the effect
    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("auth");

    if (role !== "LECTURER" || !userId || !token) return;

    const socket = io("http://localhost:5000");

    socket.on("connect", () => {
      console.log("Lecturer socket connected:", socket.id);

      socket.emit("join-role", "LECTURER");
      socket.emit("join-user", userId);
    });

    socket.on("new-notice", () => {
      console.log("🔔 New notice received");
      setUnreadCount((prev) => prev + 1);
    });

    socket.on("notice-read", () => {
      setUnreadCount((prev) => Math.max(prev - 1, 0));
    });

    return () => {
      socket.disconnect();
    };
  }, []); // ✅ DO NOT put localStorage values here

  /* ===============================
     🔢 FETCH UNREAD COUNT ON LOAD
  ================================ */
  useEffect(() => {
    const token = localStorage.getItem("auth");
    if (!token) return;

    const fetchUnreadCount = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/notices/unread/count",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setUnreadCount(res.data.unread);
      } catch (err) {
        console.error("Failed to fetch unread count");
      }
    };

    fetchUnreadCount();
  }, []);

  /* ===============================
     🔔 NAVIGATE TO NOTIFICATIONS
  ================================ */
  const handleBellClick = () => {
    navigate("/lecturer/notifications");
  };

  /* ===============================
     🚪 LOGOUT
  ================================ */
  const handleLogout = () => {
    localStorage.clear();
    navigate("/lecturer/login");
  };

  return (
    <header className="top-header">
      {/* Hamburger */}
      <button
        className="hamburger-btn"
        onClick={toggleSidebar}
        aria-label="Toggle sidebar"
      >
        {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Title */}
      <h1 className="header-title">Lecturer Dashboard</h1>

      {/* Actions */}
      <div className="header-actions">
        <button
          className="icon-btn notification-btn"
          onClick={handleBellClick}
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className="notification-badge">{unreadCount}</span>
          )}
        </button>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={18} /> Logout
        </button>
      </div>
    </header>
  );
};

export default TopHeader;
