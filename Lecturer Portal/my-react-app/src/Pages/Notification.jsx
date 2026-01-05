import { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const Notifications = () => {
  const [notices, setNotices] = useState([]);
  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  useEffect(() => {
    const token = localStorage.getItem("auth");
    if (!token || !role || !userId) return;

  
    axios
      .get("http://localhost:5000/api/notices", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setNotices(res.data));


    return () => socket.disconnect();
  }, []);

  const markAsRead = async (id) => {
    const token = localStorage.getItem("auth");

    await axios.post(
      `http://localhost:5000/api/notices/${id}/read`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setNotices((prev) =>
      prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
    );
  };

  return (
    <>
    <h1>Notification Page</h1>
    <ul>
      {notices.map((n) => (
        <li key={n._id}>
          <b>{n.title}</b>
          <p>{n.message}</p>
          {!n.isRead && <button onClick={() => markAsRead(n._id)}>Mark as read</button>}
        </li>
      ))}
    </ul>

    </>
  );
};

export default Notifications;
