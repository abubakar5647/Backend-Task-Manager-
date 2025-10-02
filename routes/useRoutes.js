const express = require("express");
const { registerUser, loginUser } = require("../controller/userController");
const { addTask } = require("../controller/taskController");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/add-user", registerUser);
router.post("/login", loginUser);

// task apis
router.post("/add-task", authMiddleware, addTask);

module.exports = router;
