import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
    task: {
        type: String,
        required: [true, "Please enter task name"]
    },
    completed: {
        type: Boolean,
        default: false
    },
    scheduleDate: {
        type: Date,
        required: [true, "Schedule Date is required"]
    }
},
    {
        timestamps: true
    }
)

const Task = mongoose.model("Task", taskSchema);
export default Task;