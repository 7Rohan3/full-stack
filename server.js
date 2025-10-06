// Import dependencies
const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");
const bodyParser = require("body-parser");
const cors = require("cors");

// Initialize app
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/productDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connected Successfully"))
.catch(err => console.log("❌ MongoDB Connection Failed:", err));

// Routes
app.use("/api/products", productRoutes);

// Default Route
app.get("/", (req, res) => {
    res.send("Welcome to Product CRUD API 🚀");
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
