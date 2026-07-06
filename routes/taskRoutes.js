import express from "express";
import {
    getAllTasks,
    createTask,
    getEditTask,
    updateTask,
    deleteTask
} from "../controllers/taskController.js";

import { isLoggedIn } from "../middleware/auth.js";

const router = express.Router();

// ALL TASK ROUTES PROTECTED
router.get("/", isLoggedIn, getAllTasks);
router.post("/create", isLoggedIn, createTask);
router.get("/create", isLoggedIn, (req, res) => {
    res.render("tasks/create");
});

router.get("/edit/:id", isLoggedIn, getEditTask);
router.post("/edit/:id", isLoggedIn, updateTask);
router.post("/delete/:id", isLoggedIn, deleteTask);

export default router;