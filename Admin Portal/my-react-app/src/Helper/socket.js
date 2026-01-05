// src/Helper/socket.js
import { io } from "socket.io-client";

let socket = null;

export const connectSocket = () => {
  if (socket) return socket; // prevent multiple connections

  const user = JSON.parse(localStorage.getItem("user"));
  if (!user?.token) return null;

  socket = io("http://localhost:5000", {
    auth: { token: user.token },
    transports: ["websocket"],
    withCredentials: true,
  });

  socket.on("connect", () => {
    console.log("🟢 Socket connected:", socket.id);
    socket.emit("join-room", user.role); // STUDENT | LECTURER
  });

  socket.on("disconnect", () => {
    console.log("🔴 Socket disconnected");
  });

  return socket;
};

export const getSocket = () => socket;
