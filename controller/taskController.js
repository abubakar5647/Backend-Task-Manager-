const Task = require("../models/Task");

const addTask = async (req, res) => {
  try {
    const { title, description, date, status } = req.body;

    const task = new Task({
      title,
      description,
      date,
      status,
      userId: req.user.id,
    });
    const savedTask = await task.save();
    console.log("savedTask=======", savedTask);
    res.json(savedTask);
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ message: e.message });
  }
};

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.id });
    res.json(tasks);
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ message: e.message });
  }
};

const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById();
    res.json(task);
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ message: e.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, date, status } = req.body;

    const updatedTask = await Task.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { title, description, date, status },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found or not yours" });
    }

    res.json(updatedTask);
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ message: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await Task.findOneAndDelete({
      _id: id,
      userId: req.user.id,
    });

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found or not yours" });
    }

    res.json({ message: "Task deleted successfully", deletedTask });
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addTask, getTasks, getTaskById, updateTask, deleteTask };
