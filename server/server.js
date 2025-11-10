require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
const translationsRouter = require("./routes/translations");
app.use("/api/translations", translationsRouter);

// Test route
app.get("/", (req, res) => {
  res.send("Abmuco Translation Backend is running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
