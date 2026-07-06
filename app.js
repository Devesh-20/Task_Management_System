import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import taskRoutes from "./routes/taskRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

// ========================
// MIDDLEWARE
// ========================
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// ========================
// VIEW ENGINE
// ========================
app.set("view engine", "ejs");

// ========================
// ROUTES
// ========================
app.use("/", authRoutes);
app.use("/tasks", taskRoutes);

// Home redirect
app.get("/", (req, res) => {
    res.redirect("/tasks");
});

// ========================
// DATABASE + SERVER START
// ========================
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");
        app.listen(PORT, () => {
            console.log(` Server running at: ${BASE_URL}`);
        });
    })
    .catch((err) => {
        console.log("MongoDB Connection Error:", err);
    });