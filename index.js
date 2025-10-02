const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/DB");
const userRoutes = require("./routes/useRoutes");

dotenv.config();
const app = express();
app.use(cors());
const port = 3000;

app.use(express.json());

connectDB();

// Routes
app.use("/users", userRoutes);

app.listen(port, () =>
  console.log(`Server running on http://localhost:${port}`)
);
