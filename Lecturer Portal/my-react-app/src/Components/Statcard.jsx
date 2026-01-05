import React from "react";
import { BookOpen, Users, CheckCircle, AlertCircle } from "lucide-react";
import "./Statcard.css";

const StatCard = ({ title, value, type }) => {
  // Select icon and color based on type
  let icon, bgColor;
  switch (type) {
    case "courses":
      icon = <BookOpen size={28} />;
      bgColor = "#4f46e5"; // Indigo
      break;
    case "students":
      icon = <Users size={28} />;
      bgColor = "#10b981"; // Green
      break;
    case "active":
      icon = <CheckCircle size={28} />;
      bgColor = "#f59e0b"; // Amber
      break;
    case "pending":
      icon = <AlertCircle size={28} />;
      bgColor = "#ef4444"; // Red
      break;
    default:
      icon = <BookOpen size={28} />;
      bgColor = "#4f46e5";
  }

  return (
    <div className="stat-card" style={{ borderLeft: `5px solid ${bgColor}` }}>
      <div className="stat-icon" style={{ color: bgColor }}>
        {icon}
      </div>
      <div className="stat-info">
        <p className="stat-title">{title}</p>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;
