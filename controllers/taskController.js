import Task from "../models/Task.js";

// GET ALL + SEARCH + FILTER + STATS
export const getAllTasks = async (req, res) => {
    try {
        const { search, status, priority } = req.query;

        let filter = {};

        if (search) {
            filter.title = { $regex: search, $options: "i" };
        }

        if (status && status !== "All") {
            filter.status = status;
        }

        if (priority && priority !== "All") {
            filter.priority = priority;
        }

        const tasks = await Task.find(filter).sort({ createdAt: -1 });

        const totalTasks = await Task.countDocuments();
        const completedTasks = await Task.countDocuments({ status: "Completed" });
        const pendingTasks = await Task.countDocuments({ status: "Pending" });

        res.render("tasks/index", {
            tasks,
            stats: {
                totalTasks,
                completedTasks,
                pendingTasks
            },
            filters: req.query
        });

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
};

// CREATE TASK
export const createTask = async (req, res) => {
    try {
        await Task.create(req.body);
        res.redirect("/tasks");
    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
};

// EDIT PAGE
export const getEditTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        res.render("tasks/edit", { task });
    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
};

// UPDATE TASK
export const updateTask = async (req, res) => {
    try {
        await Task.findByIdAndUpdate(req.params.id, req.body);
        res.redirect("/tasks");
    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
};

// DELETE TASK
export const deleteTask = async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.redirect("/tasks");
    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
};