const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static HTML files
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/chat", (req, res) => {
  res.sendFile(path.join(__dirname, "chat.html"));
});

app.get("/news", (req, res) => {
  res.sendFile(path.join(__dirname, "news.html"));
});

// Default namespace
io.on("connection", (socket) => {
  console.log("User connected to /");
});

// Chat namespace
const chat = io.of("/chat");
    chat.on("connection", (socket) => {
    console.log("User connected to /chat");
    socket.on("message", (msg) => {
        chat.emit("message", msg); // broadcast to /chat
    });
});

// News namespace
const news = io.of("/news");
    news.on("connection", (socket) => {
    console.log("User connected to /news");
    socket.on("message", (msg) => {
        news.emit("message", msg); // broadcast to /news
    });
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
