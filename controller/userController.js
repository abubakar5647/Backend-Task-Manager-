const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const secretKey = process.env.JWT_SECRET || "your_super_secret_key";

const registerUser = async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 6);

    const user = new User({
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
    });

    const savedUser = await user.save();
    console.log("savedUser=======", savedUser);
    res.json(savedUser);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

const loginUser = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    return res.status(401).json({ message: "Invalid email" });
  }

  try {
    const match = await bcrypt.compare(req.body.password, user.password);

    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const accessToken = jwt.sign(
      { id: user._id, email: user.email },
      secretKey,
      { expiresIn: "1h" }
    );

    const payload = {
      userId: user._id,
      name: user.name,
      email: user.email,
    };

    res.json({
      accessToken,
      user: payload,
    });

    console.log("accessToken:", accessToken);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: e.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
    console.log("user==", user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: e.message });
  }
};

module.exports = { registerUser, loginUser, getAllUsers, getUserById };
