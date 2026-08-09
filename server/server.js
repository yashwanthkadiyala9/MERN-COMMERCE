require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log("MongoDB connection error:", error));

app.get("/", (req, res) => {
  res.send("Backend is working!");
});

app.post("/login", (req, res) => {
  console.log(req.body);

  res.json({
    message: "Login API working!",
    success: true
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});