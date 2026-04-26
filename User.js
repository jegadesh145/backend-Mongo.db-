// User.js - Mongoose Model
// This file defines the structure (schema) of the data we store in MongoDB

const mongoose = require('mongoose');

// Define the schema - what fields each user document will have
const userSchema = new mongoose.Schema({
  name: {
    type: String,       // Field type is text
    required: true,     // This field must be provided
    trim: true          // Removes extra whitespace from start/end
  },
  email: {
    type: String,       // Field type is text
    required: true,     // This field must be provided
    trim: true,         // Removes extra whitespace
    lowercase: true     // Automatically converts email to lowercase
  },
  createdAt: {
    type: Date,
    default: Date.now   // Automatically sets the current date/time
  }
});

// Create the model from the schema
// 'User' will map to a MongoDB collection called 'users'
const User = mongoose.model('User', userSchema);

// Export so server.js can use it
module.exports = User;
