const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const healthRoutes = require("./routes/healthRoutes");
const templateRoutes = require("./routes/templateRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/health", healthRoutes);
app.use("/api/templates", templateRoutes);


// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "🚀 LeadSaver Backend is Running!",
  });
});

// Server Port
const PORT = process.env.PORT || 5000;

// Connection To DB
connectDB();

//Start Server
  app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});