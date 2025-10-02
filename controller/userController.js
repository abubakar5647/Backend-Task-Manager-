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
    if (match) {
      res.json({
        accessToken: accessToken,
        user: payload,
      });
      console.log("accessToken", accessToken);
    } else {
      res.json({ message: "Invalid Credentials" });
    }
  } catch (e) {
    console.log(e);
  }
};

module.exports = { registerUser, loginUser };
