
const express = require("express");
const apiRouter = express.Router();
const Task = require("../models/task.model");

module.exports = function (app) {

  apiRouter.post("/create-task", async (req, res) => {
    try {
      const { title, description, priority, dueDate } = req.body;

      if (!title || !dueDate) {
        return res.status(200).json({ message: "Title and Due Date are required" });
      }

      const data = new Task({ title, description, priority, dueDate });
      await data.save();

      res.status(200).json({ message: "Task created successfully", data });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  apiRouter.get("/get-tasks", async (req, res) => {
    try {
      const alldata = await Task.find().sort({ dueDate: 1 });
      res.status(200).json({ message: "Tasks fetched successfully", alldata });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  apiRouter.post("/update-task-status", async (req, res) => {
    try {
      const { taskId, status } = req.body;

      const task = await Task.findByIdAndUpdate(taskId, { status }, { new: true });
      if (!task) return res.status(200).json({ message: "Task not found" });

      res.status(200).json({ message: "Task updated successfully", task });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  apiRouter.post("/delete-task", async (req, res) => {
    try {
      const { taskId } = req.body;

      const task = await Task.findByIdAndDelete(taskId);
      if (!task) return res.status(200).json({ message: "Task not found" });

      res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  app.use("/", apiRouter);
};
