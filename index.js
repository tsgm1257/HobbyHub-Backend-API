const express = require("express");
const cors = require("cors");
const { connectDB } = require("./db/connect");
const groupRoutes = require("./routes/groups");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/groups", groupRoutes);

app.get("/", (req, res) => {
  res.send("HobbyHub Server is running");
});

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
});
