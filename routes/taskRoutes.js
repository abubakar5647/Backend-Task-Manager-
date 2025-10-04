const express = require("express");
const {
  addTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controller/taskController");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/addTask", authMiddleware, addTask);

router.get("/getTasks", authMiddleware, getTasks);

router.put("/updateTask/:id", authMiddleware, updateTask);

router.delete("/deleteTask/:id", authMiddleware, deleteTask);

module.exports = router;
