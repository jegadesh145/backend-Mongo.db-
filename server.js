// server.js - Main Express Server
// This is the entry point of our backend application

// ─── Import Required Packages ────────────────────────────────────────────────
const express  = require('express');   // Web framework for Node.js
const mongoose = require('mongoose');  // ODM library to work with MongoDB
const cors     = require('cors');      // Allows the HTML file to call this server
const User     = require('./User');    // Our User model (schema)

// ─── App Setup ───────────────────────────────────────────────────────────────
const app  = express();
const PORT = 5000; // Server will run on http://localhost:5000

// ─── Middleware ───────────────────────────────────────────────────────────────
// Middleware runs on every request before it reaches the route handler

app.use(cors());              // Allow cross-origin requests (needed for HTML frontend)
app.use(express.json());      // Parse incoming JSON request bodies

// ─── MongoDB Connection ───────────────────────────────────────────────────────
const MONGO_URI = 'mongodb://127.0.0.1:27017/mydatabase';

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB successfully!');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1); // Stop the server if DB connection fails
  });

// ─── Routes ───────────────────────────────────────────────────────────────────

// POST /add-user
// Receives { name, email } from the frontend and saves it to MongoDB
app.post('/add-user', async (req, res) => {
  try {
    const { name, email } = req.body; // Destructure values from request body

    // Basic validation — make sure both fields were sent
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Both name and email are required.'
      });
    }

    // Create a new User document using the model
    const newUser = new User({ name, email });

    // Save the document to MongoDB
    await newUser.save();

    console.log(`📥 New user saved → Name: ${name}, Email: ${email}`);

    // Send a success response back to the frontend
    res.status(201).json({
      success: true,
      message: `User "${name}" has been saved successfully!`,
      data: newUser
    });

  } catch (error) {
    // If anything goes wrong, send a 500 error response
    console.error('❌ Error saving user:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.'
    });
  }
});

// GET / — simple health-check route
app.get('/', (req, res) => {
  res.send('🚀 Contact Form API is running! Use POST /add-user to save data.');
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🌐 Server is running at http://localhost:${PORT}`);
});
