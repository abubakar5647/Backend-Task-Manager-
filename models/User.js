const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // fixed
    },
    email: {
      type: String,
      required: true, // fixed
      unique: true,
    },
    password: {
      type: String,
      required: true, // fixed
    },
  },
  { timestamps: true } // fixed
);

module.exports = mongoose.model("User", userSchema);
