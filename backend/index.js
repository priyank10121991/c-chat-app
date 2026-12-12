
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const server = http.createServer(app);

// Express CORS
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
  methods: ["GET", "POST"],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request debugging
app.use((req, res, next) => {
  console.log("Method:", req.method);
  console.log("URL:", req.url);
  console.log("Request Body:", req.body);
  next();
});

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Chat server is working successfully"
  });
});

// Authentication routes
app.use("/api/users", require("./routes/userRoutes"));

// Socket.IO CORS: allow both frontend ports
// Socket.IO Setup
const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      process.env.FRONTEND_URL
    ].filter(Boolean),
    methods: ["GET", "POST"],
    credentials: true
  }
});

// Connected Users
const users = {};

// Socket Connection
io.on("connection", (socket) => {

  console.log("New user connected:", socket.id);

  // User Joined
  socket.on("joined", ({ user }) => {

    if (!user) return;

    users[socket.id] = user;

    console.log("User joined:", user);

    socket.broadcast.emit("userJoined", {
      user: "Admin",
      message: `${user} has joined the chat`
    });

    socket.emit("welcome", {
      user: "Admin",
      message: `Welcome to the chat, ${user}`
    });

  });

  // Receive Message
  socket.on("message", ({ message }) => {

    if (!users[socket.id] || !message) return;

    const messageData = {
      user: users[socket.id],
      message,
      id: socket.id
    };

    io.emit("sendMessage", messageData);

    console.log("Message received:", messageData);

  });

  // User Disconnect
  socket.on("disconnect", () => {

    const user = users[socket.id];

    if (user) {
      socket.broadcast.emit("leave", {
        user: "Admin",
        message: `${user} has left the chat`
      });
    }

    delete users[socket.id];

    console.log("User disconnected:", socket.id);

  });

});

// Server error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(500).json({
    message: "Internal Server Error"
  });
});

// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");

    const PORT = process.env.PORT || 8000;

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`http://localhost:${PORT}`);
    });

  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

connectDB();
