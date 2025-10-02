const Task = require("../models/Task");

const addTask = async (req, res) => {
  try {
    const user = new Task(req.body);

    const savedTask = await user.save();
    console.log("savedTask=======", savedTask);
    res.json(savedTask);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

module.exports = { addTask };
