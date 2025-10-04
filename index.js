const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/DB");
const userRoutes = require("./routes/useRoutes");
const taskRoutes = require("./routes/taskRoutes");

dotenv.config();
const app = express();
app.use(cors());
const port = 3000;

app.use(express.json());

connectDB();

// Routes
app.use("/users", userRoutes);

app.use("/tasks", taskRoutes);

app.listen(port, () =>
  console.log(`Server running on http://localhost:${port}`)
);
