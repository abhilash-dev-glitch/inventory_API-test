require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const morgan = require("morgan");

const logger = require("./middlewares/logger");
const notFound = require("./middlewares/notFound");
const itemRoutes = require("./routes/itemRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(morgan("dev"));
app.use(logger);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB Atlas"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Routes
app.get("/", (req, res) => {
  res.send("Inventory API is Running");
});

app.get("/health", (req, res) => {
  res.json({
    status: "Server is healthy ✅",
    uptime: process.uptime(),
    timestamp: new Date(),
  });
});

// Item routes
app.use("/items", itemRoutes);

// 404 handler
app.use(notFound);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
