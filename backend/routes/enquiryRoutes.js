// Enquiry Routes
// Defines all endpoints for enquiry operations

const express = require('express');
const router = express.Router();

// Import validation middleware
const validateEnquiry = require('../middleware/validateEnquiry');

// Import controller functions
const {
  createEnquiry,
  getAllEnquiries,
  getEnquiryById,
} = require('../controllers/enquiryController');

/**
 * POST /api/enquiry
 * Create a new enquiry
 * Requires: name, email, phone
 * Uses: validateEnquiry middleware
 */
router.post('/', validateEnquiry, createEnquiry);

/**
 * GET /api/enquiry
 * Fetch all enquiries sorted by latest first
 */
router.get('/', getAllEnquiries);

/**
 * GET /api/enquiry/:id
 * Fetch a single enquiry by ID
 */
router.get('/:id', getEnquiryById);

module.exports = router;
