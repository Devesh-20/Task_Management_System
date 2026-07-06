import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: String,
    description: String,
    priority: {
        type: String,
        default: "Medium"
    },
    status: {
        type: String,
        default: "Pending"
    },
    category: String,
    dueDate: Date
}, { timestamps: true });

export default mongoose.model("Task", taskSchema);