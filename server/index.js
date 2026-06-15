const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const User = require("./models/User");

// Connect DB first
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected 🚀");

    const PORT = process.env.PORT || 5000;

    // Start server AFTER DB connects
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => console.log("DB error:", err));

// Test route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

app.get("/api/profile", verifyToken, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
});
// sign up route
app.post("/api/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 🔴 VALIDATION (ADD THIS)
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // optional: extra safety
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign(
  { id: user._id },
  process.env.JWT_SECRET || "secretkey",
  { expiresIn: "1d" }
);

res.json({
  message: "User created",
  token,
  user
});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Login route
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. check user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // 2. check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // 3. create token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//ADD LINKS
app.post("/api/add-link", verifyToken, async (req, res) => {
  try {
    const { title, url } = req.body;

    const user = await User.findById(req.user.id);

    user.links.push({ title, url });

    await user.save();

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//fetch links
app.get("/api/user/:name", async (req, res) => {
  try {
    const user = await User.findOne({ name: req.params.name });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//delete link
app.delete("/api/delete-link/:linkId", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    user.links = user.links.filter(
      (link) => link._id.toString() !== req.params.linkId
    );

    await user.save();

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// edit link
app.put("/api/edit-link/:linkId", verifyToken, async (req, res) => {
  try {
    const { title, url } = req.body;

    const user = await User.findById(req.user.id);

    const link = user.links.id(req.params.linkId);

    if (!link) {
      return res.status(404).json({ message: "Link not found" });
    }

    link.title = title;
    link.url = url;

    await user.save();

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});