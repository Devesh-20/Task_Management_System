const express = require("express");
const path = require("path");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");

const connectDB = require("./config/database");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/auth", authRoutes);

// Static files
app.use(express.static(path.join(__dirname, "public")));

// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

connectDB();

// Home Route
app.get("/", (req, res) => {
    res.send("Task Management System is running.");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});