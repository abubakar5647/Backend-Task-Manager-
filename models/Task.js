const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: String,
  status: {
    type: String,
    enum: ["completed", "pending"],
    default: "pending",
  },
});

module.exports = mongoose.model("Task", taskSchema);
