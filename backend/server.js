// Main Server File
// Express application entry point with middleware and route configuration

// Load environment variables from .env file
require('dotenv').config();

// Import required modules
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Import routes
const enquiryRoutes = require('./routes/enquiryRoutes');

// Initialize Express application
const app = express();

// Get port from environment variables or use default 5000
const PORT = process.env.PORT || 5000;

// ============ MIDDLEWARE SETUP ============

// Parse incoming JSON requests with a size limit
app.use(express.json({ limit: '10mb' }));

// Parse incoming form-encoded requests
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Enable CORS to allow requests from different origins
// This allows the React frontend to communicate with the backend
app.use(
  cors({
    origin: '*', // Allow all origins (configure as needed for production)
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    credentials: false,
  })
);

// ============ ROUTES ============

/**
 * Health check endpoint
 * Returns: { status: "OK" }
 */
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
  });
});

/**
 * API Routes
 * All enquiry endpoints are prefixed with /api/enquiry
 */
app.use('/api/enquiry', enquiryRoutes);

// ============ ERROR HANDLING ============

/**
 * 404 Not Found Handler
 * Handles requests to undefined routes
 */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

/**
 * Global Error Handler
 * Catches all errors from routes and middleware
 */
app.use((error, req, res, next) => {
  console.error('Global error handler:', error.message);

  res.status(error.status || 500).json({
    success: false,
    message: error.message || 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? error : undefined,
  });
});

// ============ SERVER STARTUP ============

/**
 * Start the Express server
 * Connect to MongoDB first, then listen on specified port
 */
const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Start listening on the specified port
    app.listen(PORT, () => {
      console.log(`\n✓ Server running on http://localhost:${PORT}`);
      console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log('\nEndpoints:');
      console.log(`  POST   http://localhost:${PORT}/api/enquiry       - Create enquiry`);
      console.log(`  GET    http://localhost:${PORT}/api/enquiry       - Get all enquiries`);
      console.log(`  GET    http://localhost:${PORT}/api/enquiry/:id   - Get enquiry by ID`);
      console.log(`  GET    http://localhost:${PORT}/health            - Health check\n`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

// Start the server
startServer();

// ============ GRACEFUL SHUTDOWN ============

/**
 * Handle graceful shutdown on SIGTERM signal
 */
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  process.exit(0);
});

module.exports = app;
