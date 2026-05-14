const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");

// ENV config
dotenv.config();


// DB connect
const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const careerRoutes = require("./routes/careerRoutes");

// App init
const app = express();

// Connect DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes use
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/career", careerRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// Port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});