import express from "express";
import bcrypt from "bcrypt";
import adminuserModel from "../models/userModel.js";

const adminUserRouter = express.Router();

// Get all users (excluding passwords)
adminUserRouter.get("/all", async (req, res) => {
  try {
    const users = await adminuserModel.find({}, "-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// Add a new user
adminUserRouter.post("/add", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user already exists
    const existingUser = await adminuserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user with hashed password
    const newUser = new adminuserModel({ email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "User added successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to add user" });
  }
});

// Delete user by ID
adminUserRouter.delete("/delete/:id", async (req, res) => {
  try {
    await adminuserModel.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete user" });
  }
});

export default adminUserRouter;
