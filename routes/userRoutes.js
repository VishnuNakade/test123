import express from "express";
import User from "../models/userModel.js";

const router = express.Router();

// POST: Add new user
router.post("/", async (req, res) => {
  try {
   

    const name = req.body.name;
    const email = req.body.email;
    const age = req.body.age;
    

    if (!name || !email || !age) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const newUser = await User.create({ name, email, age });
    res.status(201).json(newUser);
  } catch (error) {
    console.error("❌ Error:", error.message);
    res.status(500).json({ message: error.message });
  }
});

export default router;
