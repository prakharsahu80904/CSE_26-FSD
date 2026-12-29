const express = require("express");
const path = require("path");
const productRoutes = require("./routes/productRoutes");
const { notFoundHandler, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

// Body parsers
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Static dashboard assets
app.use(express.static(path.join(__dirname, "public")));

// REST API routes
app.use("/api/products", productRoutes);

// Health endpoint
app.get("/api/health", (req, res) => {
    res.status(200).json({ success: true, status: "ok" });
});

// Unknown routes & central error handling
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
