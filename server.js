// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import User from "./models/userModel.js";

dotenv.config();

const app = express();

// Middleware - MUST be BEFORE routes
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Parses JSON bodies
app.use(express.urlencoded({ extended: true }));

// Connect DB
connectDB();

// Routes
app.use("/api/users", userRoutes);

app.get("/", (req, res) => res.send("✅ API is running..."));



app.post("/saveuser", async (req, res) => {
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

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));