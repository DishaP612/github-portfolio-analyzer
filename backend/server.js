require('dotenv').config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const githubRoutes = require("./routes/githubRoutes");
app.use("/api/github",githubRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Github Portfolio Analyzer API Running");
});

// Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port 5000`);
});