// backend/server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Logger middleware
const logger = require("./middleware/logger");
app.use(logger);

const PORT = process.env.PORT || 5000;

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smartpanic")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err.message));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/contacts", require("./routes/contacts"));
app.use("/api/alert", require("./routes/alert"));
app.use("/api/admin", require("./routes/admin"));

// Test root route
app.get("/", (req, res) => {
  res.send("🚨 SmartPanic API Running...");
});

// Error handler MUST be last
const errorHandler = require("./middleware/errorHandler");
app.use(errorHandler);

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on PORT ${PORT}`));