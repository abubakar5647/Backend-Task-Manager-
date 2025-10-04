const express = require("express");
const {
  registerUser,
  loginUser,
  getAllUsers,
  getUserById,
} = require("../controller/userController");
const router = express.Router();

router.post("/add-user", registerUser);

router.post("/login", loginUser);

router.get("/getAllUsers", getAllUsers);

router.get("/getUserById/:id", getUserById);

module.exports = router;
