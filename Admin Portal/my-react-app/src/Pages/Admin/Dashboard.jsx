import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Megaphone, Handshake, TrendingUp } from "lucide-react";

import StatCard from "../../Components/Admin/StatCard";
import PaymentAmountCard from "../../Components/Admin/PaymentAmount";
import NoticeBoard from "../../Components/Admin/Noticeboard";
import { getDashboardStats } from "../../api/adminApi";
import { runProbationCheck } from "../../api/userApi";
import "../../Styles/Admin/Dashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalStudents: 0,
    acceptedStudents: 0,
    rejectedStudents: 0,
    totalLecturers: 0,
    payments: {
      today: 0,
      month: 0,
      year: 0,
    },
  });

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ===============================
     AUTH CHECK
  ================================ */
  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (!storedUser) {
      navigate("/admin/login");
      return;
    }
    setUser(JSON.parse(storedUser));
  }, [navigate]);

  /* ===============================
     FETCH DASHBOARD STATS
  ================================ */
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        if (data) setStats(data);
      } catch (err) {
        console.error("DASHBOARD STATS ERROR:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <p className="loading-text">Loading dashboard...</p>;
  if (!user) return null;

/* ===============================
          HANDLE PROBATION
      ================================ */
   const handleProbationCheck = async () => {
    await runProbationCheck();
    alert("Probation check completed");
  };


  return (
    <div className="admin-dashboard-grid">
      {/* ===============================
          DASHBOARD HEADER
      ================================ */}
      <div className="dashboard-header">
      <h1 className="dashboard-title">
        <Handshake size={30} className="dashboard-icon handshake" />
        Welcome back, {user.firstName} {user.surname}
      </h1>

      <p className="dashboard-subtitle">
        <TrendingUp size={20} className="dashboard-icon trending" />
        Let’s continue managing today’s academic operations.
      </p>
    </div>
      {/* ===============================
          STAT CARDS
      ================================ */}
      <div className="stats-grid">
        <StatCard
          title="Registered Students"
          value={stats.totalStudents}
          type="students"
        />

        <StatCard
          title="Accepted Students"
          value={stats.acceptedStudents}
          type="accepted"
          variant="success"
        />

        <StatCard
          title="Rejected Students"
          value={stats.rejectedStudents}
          type="rejected"
          variant="danger"
        />

        <StatCard
          title="Lecturers"
          value={stats.totalLecturers}
          type="lecturers"
        />
      </div>

      {/* ===============================
          PAYMENT CARDS
      ================================ */}
      <div className="payments-grid">
        <PaymentAmountCard
          title="Today's Payments"
          amount={stats.payments.today}
        />

        <PaymentAmountCard
          title="Monthly Payments"
          amount={stats.payments.month}
        />

        <PaymentAmountCard
          title="Yearly Payments"
          amount={stats.payments.year}
        />
      </div>

      {/* ===============================
          ANNOUNCEMENTS
      ================================ */}
      <h2 className="section-title">
        <Megaphone size={18} />
        Announcement Overview
      </h2>

      <div className="notice-wrapper">
        <NoticeBoard />
      </div>

         <button className="btn-probation" onClick={handleProbationCheck}>
            Run Probation & Withdrawal Check
          </button>
    </div>
  );
};

export default AdminDashboard;
