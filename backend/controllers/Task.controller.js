import Task from "../models/Task.model.js";
import mongooes from "mongoose";
import { errorHandler } from "../utils/Error.js";

// Get Task List
export const getTasks = async (req, res, next) => {
    try {
        const task = await Task.find().sort({ scheduleDate: 1 });
        res.json({
            statusCode: "0000",
            data: task
        })

    } catch (error) {
        return next(errorHandler(500, "Internal server error."))
    }
}

// Search Task
export const searchTask = async (req, res, next) => {
    const { task, date, completed } = req.body;
    const filter = {}
    try {
        if (task) {
            filter.task = {
                $regex: task, $options: "i"
            }
        }

        if (date) {

            const startDate = new Date(date);
            startDate.setUTCHours(0, 0, 0, 0);

            const endDate = new Date(startDate);
            endDate.setUTCDate(startDate.getUTCDate() + 1);

            filter.scheduleDate = {
                $gte: startDate,
                $lt: endDate
            }
        }

        if (completed !== undefined && completed !== null) {
            filter.completed = completed;
        }

        const tasks = await Task.find(filter);

        if (task.length === 0) {
            return res.status(404).json({
                message: 'No tasks found matching your criteria.'
            })
        }

        res.status(200).json(tasks)

    } catch (error) {
        console.log("error In search", error)
    }
}


// Create Task
export const createTask = async (req, res, next) => {
    try {

        const { task } = req.body;

        if (!task) {
            return next(errorHandler(400, "Task name is required."));
        }

        // if (completed) {
        //     return next(errorHandler(400, "Task can not be completed while creating."));
        // }

        const newTask = new Task({ task });
        await newTask.save();
        res.status(201).json({
            statusCode: "0000",
            data: `${task} task created successfully!`
        })

    } catch (error) {
        next(errorHandler(500, error))
    }
}

// Update Task
export const updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        if (!mongooes.Types.ObjectId.isValid(id)) {
            next(errorHandler(400, "Invalid Task Id Formate"))
        }

        const updateTask = await Task.findByIdAndUpdate(id, updates, {
            new: true,
            runValidators: true
        })

        if (!updateTask) {
            next(errorHandler(404, "No task found with that ID."))
        }

        res.status(200).json({
            message: "Task updated successfully",
            task: updateTask
        })

    } catch (error) {
        next(errorHandler(500, error))
    }
}

// Delete Task

export const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongooes.Types.ObjectId.isValid(id)) {
            next(errorHandler(400, "Invalid task ID format."))
        }

        const deleteTask = await Task.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        })

    } catch (error) {
        next(errorHandler(500, error))
    }
}

