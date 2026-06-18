// Validation Middleware
// Validates enquiry data before it reaches the controller

/**
 * Validate enquiry request body
 * Checks for:
 * - Required fields (name, email, phone)
 * - Valid email format
 * - Phone contains exactly 10 digits
 */
const validateEnquiry = (req, res, next) => {
  try {
    // Destructure fields from request body
    const { name, email, phone } = req.body;

    // Array to collect validation errors
    const errors = [];

    // Validate name
    if (!name || name.trim() === '') {
      errors.push('Name is required');
    } else if (name.length < 2) {
      errors.push('Name must be at least 2 characters');
    }

    // Validate email
    if (!email || email.trim() === '') {
      errors.push('Email is required');
    } else if (!isValidEmail(email)) {
      errors.push('Please provide a valid email address');
    }

    // Validate phone
    if (!phone || phone.trim() === '') {
      errors.push('Phone number is required');
    } else if (!isValidPhone(phone)) {
      errors.push('Phone must be exactly 10 digits');
    }

    // If there are validation errors, return 400 Bad Request
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors,
      });
    }

    // If validation passes, move to next middleware/controller
    next();
  } catch (error) {
    console.error('Validation error:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred during validation',
    });
  }
};

/**
 * Helper function to validate email format
 * Uses regex pattern matching
 */
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Helper function to validate phone number
 * Ensures exactly 10 digits
 */
const isValidPhone = (phone) => {
  // Remove any spaces or special characters and check if it's 10 digits
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

module.exports = validateEnquiry;
