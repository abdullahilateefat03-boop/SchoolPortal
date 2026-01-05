import { Users, UserCheck, UserX, GraduationCap, CreditCard } from "lucide-react";
import "./Statcard.css";

const iconMap = {
  students: <Users size={20} />,
  accepted: <UserCheck size={20} />,
  rejected: <UserX size={20} />,
  lecturers: <GraduationCap size={20} />,
  paid: <CreditCard size={20} />,
  unpaid: <CreditCard size={20} />,
};

const StatCard = ({ title, value, variant, type }) => {
  return (
    <div className={`stat-card ${variant || ""} ${type}`}>
      <div className="stat-card-top">
        <div className={`stat-card-icon ${variant || ""}`}>
          {iconMap[type]}
        </div>
      </div>

      <div className="stat-card-body">
        <span className="stat-card-title">{title}</span>
        <h2 className="stat-card-value">{value}</h2>
      </div>
    </div>
  );
};

export default StatCard;
