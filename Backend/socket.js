// let io;

// const initSocket = (server) => {
//   const { Server } = require("socket.io");

//   io = new Server(server, {
//     cors: {
//       origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
//       credentials: true,
//     },
//   });

//   io.on("connection", (socket) => {
//     console.log("🔌 Socket connected:", socket.id);

//     // Join role room
//     socket.on("join-role", (role) => {
//       socket.join(role);
//     });

//     // Join user-specific room
//     socket.on("join-user", (userId) => {
//       socket.join(userId);
//     });

//     socket.on("disconnect", () => {
//       console.log("❌ Socket disconnected:", socket.id);
//     });
//   });

//   return io;
// };

// const getIO = () => {
//   if (!io) throw new Error("Socket.io not initialized");
//   return io;
// };

// module.exports = { initSocket, getIO };


let io;

module.exports = {
  init: (server) => {
    io = require("socket.io")(server, {
      cors: {
        origin: [
          "http://localhost:5173", "http://localhost:5174", "http://localhost:5175"  
      ],
       credentials: true,
      },

    });

    io.on("connection", (socket) => {
      console.log("Socket connected:", socket.id);

      socket.on("join-role", (role) => {
        socket.join(role);
        console.log(`User joined role room: ${role}`);
      });

      socket.on("join-user", (userId) => {
        socket.join(userId);
        console.log(`User joined user room: ${userId}`);
      });

      socket.on("disconnect", () => {
        console.log("Socket disconnected:", socket.id);
      });
    });

    return io;
  },

  getIO: () => {
    if (!io) {
      throw new Error("Socket.io not initialized");
    }
    return io;
  },
};
