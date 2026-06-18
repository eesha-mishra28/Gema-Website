// Database Configuration Module
// Handles MongoDB connection using Mongoose

const mongoose = require('mongoose');

/**
 * Connect to MongoDB
 * Uses environment variables for connection string
 * Implements proper error handling and logging
 */
const connectDB = async () => {
  try {
    // Get MongoDB URI from environment variables
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }

    // Connect to MongoDB with modern Mongoose options
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✓ MongoDB connected successfully');
  } catch (error) {
    console.error('✗ MongoDB connection failed:', error.message);
    // Exit process with failure code
    process.exit(1);
  }
};

module.exports = connectDB;
