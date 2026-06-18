// Enquiry Controller
// Handles all enquiry-related operations (create, read)

const Enquiry = require('../models/Enquiry');

/**
 * POST /api/enquiry
 * Create a new enquiry and save to MongoDB
 * Expects: { name, email, phone }
 * Returns: Success/Error response
 */
const createEnquiry = async (req, res) => {
  try {
    // Destructure validated data from request body
    const { name, email, phone } = req.body;

    // Create a new Enquiry document
    const enquiry = new Enquiry({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim().replace(/\s/g, ''), // Remove spaces
    });

    // Save enquiry to MongoDB
    await enquiry.save();

    // Return success response with saved enquiry data
    return res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: {
        id: enquiry._id,
        name: enquiry.name,
        email: enquiry.email,
        phone: enquiry.phone,
        createdAt: enquiry.createdAt,
      },
    });
  } catch (error) {
    console.error('Error creating enquiry:', error.message);

    // Handle MongoDB validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: messages,
      });
    }

    // Handle duplicate key errors (if email/phone unique constraint exists)
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({
        success: false,
        message: `This ${field} is already registered`,
      });
    }

    // Generic error response
    return res.status(500).json({
      success: false,
      message: 'An error occurred while processing your request',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

/**
 * GET /api/enquiry
 * Fetch all enquiries from MongoDB sorted by latest first
 * Returns: Array of enquiries
 */
const getAllEnquiries = async (req, res) => {
  try {
    // Fetch all enquiries from MongoDB, sorted by newest first
    const enquiries = await Enquiry.find()
      .sort({ createdAt: -1 }) // -1 for descending (latest first)
      .exec();

    // Return enquiries with metadata
    return res.status(200).json({
      success: true,
      message: 'Enquiries retrieved successfully',
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    console.error('Error fetching enquiries:', error.message);

    return res.status(500).json({
      success: false,
      message: 'An error occurred while fetching enquiries',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

/**
 * GET /api/enquiry/:id
 * Fetch a single enquiry by ID
 */
const getEnquiryById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate if id is a valid MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid enquiry ID',
      });
    }

    // Find enquiry by ID
    const enquiry = await Enquiry.findById(id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Enquiry retrieved successfully',
      data: enquiry,
    });
  } catch (error) {
    console.error('Error fetching enquiry:', error.message);

    return res.status(500).json({
      success: false,
      message: 'An error occurred while fetching the enquiry',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};

// Export controller functions
module.exports = {
  createEnquiry,
  getAllEnquiries,
  getEnquiryById,
};
