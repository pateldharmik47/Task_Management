import express from 'express';
import { getTasks, createTask, searchTask, updateTask, deleteTask } from '../controllers/Task.controller.js';


const router = express.Router();

router.get("/", getTasks)
router.post("/search", searchTask)
router.post("/createTask", createTask)
router.patch("/:id", updateTask)
router.delete("/:id", deleteTask)

export default router